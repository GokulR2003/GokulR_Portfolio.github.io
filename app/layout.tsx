import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gokul R — Hardware Systems Engineer | FPGA | Power Electronics",
  description: "Portfolio of Gokul R, an Electrical & Electronics Engineering researcher specializing in hardware systems, power electronics, FPGA design, and Edge-AI at SASTRA University.",
  keywords: ["hardware engineering", "FPGA", "power electronics", "RTL design", "PCB design", "Edge AI", "Gokul R", "SASTRA"],
  authors: [{ name: "Gokul R" }],
  openGraph: {
    title: "Gokul R — Hardware Systems Engineer",
    description: "Designing hardware systems from RTL architecture to PCB implementation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
