import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ping-Chi — Automated API Health & Speed Monitor",
  description:
    "Monitor HTTP/HTTPS endpoints for downtime and latency degradation with tiered Discord, Slack, and Resend alerts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
