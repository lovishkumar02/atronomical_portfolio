import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${siteConfig.displayName} in a cream astronaut suit against a midnight sky`;

export default async function SocialPreview() {
  const portrait = await readFile(
    join(process.cwd(), "public", "Avatar_2.png"),
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        paddingLeft: 80,
        paddingRight: 45,
        color: "#f4f7fa",
        background:
          "radial-gradient(circle at 78% 45%, #214964, #01151e 57%, #000a0f)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <span style={{ color: "#82f3df", fontSize: 32 }}>
          {siteConfig.siteName}
        </span>
        <span style={{ fontSize: 80, fontWeight: 700 }}>
          {siteConfig.displayName}
        </span>
        <span style={{ fontSize: 29 }}>{siteConfig.tagline}</span>
      </div>
      {/* ImageResponse renders the embedded asset directly. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/png;base64,${portrait.toString("base64")}`}
        width={410}
        height={615}
        alt=""
      />
    </div>,
    size,
  );
}
