import { ImageResponse } from "next/og";

export const alt = "Louay Ben Ali — monogram";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const dots = [
  { left: 40, top: 40, color: "#C5F467", opacity: 1 },
  { left: 96, top: 40, color: "#92929B", opacity: 0.55 },
  { left: 40, top: 96, color: "#92929B", opacity: 0.55 },
  { left: 96, top: 96, color: "#648BFF", opacity: 0.8 },
];

/**
 * Apple touch icon. Same geometry as `icon.svg` so the two never drift:
 * dark tile, four dots, one accent. Uses absolute placement because the OG
 * renderer only supports a subset of flex properties.
 */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0B0C0E",
        }}
      >
        {dots.map((dot) => (
          <div
            key={`${dot.left}-${dot.top}`}
            style={{
              position: "absolute",
              left: dot.left,
              top: dot.top,
              width: 44,
              height: 44,
              borderRadius: 999,
              backgroundColor: dot.color,
              opacity: dot.opacity,
            }}
          />
        ))}
      </div>
    ),
    size,
  );
}
