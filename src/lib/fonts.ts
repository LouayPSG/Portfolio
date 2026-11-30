import localFont from "next/font/local";

export const spaceGrotesk = localFont({
  src: "../assets/fonts/space-grotesk-latin-var.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  style: "normal",
  display: "swap",
});

export const inter = localFont({
  src: "../assets/fonts/inter-latin-var.woff2",
  variable: "--font-inter",
  weight: "100 900",
  style: "normal",
  display: "swap",
});

export const jetbrainsMono = localFont({
  src: "../assets/fonts/jetbrains-mono-latin-var.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  style: "normal",
  display: "swap",
  preload: false,
});
