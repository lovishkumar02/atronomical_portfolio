import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#01151e",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        width: "100%",
      }}
    >
      <div
        style={{
          alignItems: "center",
          border: "3px solid #8ee8dc",
          borderRadius: "999px",
          display: "flex",
          height: 34,
          justifyContent: "center",
          position: "relative",
          transform: "rotate(-24deg)",
          width: 48,
        }}
      >
        <div
          style={{
            background: "#f5f0df",
            borderRadius: "999px",
            boxShadow: "0 0 8px #8ee8dc",
            display: "flex",
            height: 12,
            width: 12,
          }}
        />
        <div
          style={{
            background: "#a78bfa",
            borderRadius: "999px",
            display: "flex",
            height: 7,
            position: "absolute",
            right: -4,
            top: 5,
            width: 7,
          }}
        />
      </div>
    </div>,
    size,
  );
}
