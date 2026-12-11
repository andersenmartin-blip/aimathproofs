import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Science Frontiers — Physics & Human Biology",
  description:
    "Tracking decisive AI advances in physics, medicine and human longevity — separating verified discoveries from claims still under review.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
