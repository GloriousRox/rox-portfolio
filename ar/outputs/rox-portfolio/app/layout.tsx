import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RoX | Roblox Developer & Game Designer",
  description:
    "Premium portfolio for RoX, a Roblox developer specializing in scripting, game design, UI, building, VFX, optimization, and video editing.",
  keywords: ["Roblox developer", "Roblox scripter", "game designer", "RoX", "Roblox UI designer"],
  openGraph: {
    title: "RoX | Roblox Developer & Game Designer",
    description: "Building polished Roblox experiences through scripting, game design, visual effects, UI, and creativity.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
