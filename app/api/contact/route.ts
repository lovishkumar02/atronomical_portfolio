import { contactSchema, type ContactResponse } from "@/lib/contact";

const TEN_MINUTES = 10 * 60 * 1000;
const recentSubmissions = new Map<string, number>();

function json(body: ContactResponse, status: number) {
  return Response.json(body, { status });
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );
}

async function submissionKey(name: string, email: string, message: string) {
  const encoded = new TextEncoder().encode(
    `${name}\u0000${email.toLowerCase()}\u0000${message}`,
  );
  const digest = await crypto.subtle.digest("SHA-256", encoded);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return json({ ok: false, message: "The signal was not valid JSON." }, 400);
  }

  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return json(
      {
        ok: false,
        message: "Check the highlighted fields and try again.",
        errors: result.error.flatten().fieldErrors,
      },
      400,
    );
  }

  const { name, email, message, company } = result.data;

  // Bots commonly complete fields hidden from people. Return a neutral success so
  // the field does not reveal itself as a spam check.
  if (company) {
    return json(
      { ok: true, message: "Signal received. Thanks for reaching out." },
      200,
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.CONTACT_TO_EMAIL?.trim();
  const from =
    process.env.CONTACT_FROM_EMAIL?.trim() ||
    "Mission Control <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return json(
      {
        ok: false,
        message:
          "The transmitter is not configured yet. Please use a direct contact link for now.",
      },
      503,
    );
  }

  const key = await submissionKey(name, email, message);
  const now = Date.now();

  for (const [savedKey, savedAt] of recentSubmissions) {
    if (now - savedAt > TEN_MINUTES) recentSubmissions.delete(savedKey);
  }

  if (recentSubmissions.has(key)) {
    return json(
      {
        ok: false,
        message: "That signal was already received. No need to send it again.",
      },
      409,
    );
  }

  recentSubmissions.set(key, now);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `portfolio-contact-${key}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio signal from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}</p><p><strong>Email:</strong> ${escapeHtml(email)}</p><hr><p>${escapeHtml(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });

    if (!response.ok) {
      recentSubmissions.delete(key);
      return json(
        {
          ok: false,
          message:
            "The signal could not be delivered. Please retry or use a direct contact link.",
        },
        502,
      );
    }
  } catch {
    recentSubmissions.delete(key);
    return json(
      {
        ok: false,
        message:
          "Mission Control could not reach the transmitter. Check your connection and retry.",
      },
      502,
    );
  }

  return json(
    { ok: true, message: "Signal delivered. I’ll get back to you soon." },
    200,
  );
}
