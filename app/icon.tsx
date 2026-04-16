import { ImageResponse } from "next/og";

export const size = {
  width: 512,
  height: 512,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "radial-gradient(circle at 20% 20%, rgba(34,211,238,0.30), transparent 30%), linear-gradient(135deg, #020817 0%, #071126 55%, #0b1b31 100%)",
          color: "#ecfeff",
          borderRadius: "24%",
          border: "8px solid rgba(103,232,249,0.30)",
          fontSize: 220,
          fontWeight: 700,
          letterSpacing: "-0.08em",
        }}
      >
        ST
      </div>
    ),
    size
  );
}

