import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agent Creator | Build AI Agent Crews",
  description: "A visual builder for CrewAI and AutoGen multi-agent systems",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
