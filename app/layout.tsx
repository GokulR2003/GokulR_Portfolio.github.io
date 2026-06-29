import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gokul R. — Hardware Reliability & Embedded Systems Engineer",
  description:
    "Gokul R. | FPGA, RTL & Power Electronics — building reliable hardware for safety-critical systems. Published in Scientific Reports (Nature Portfolio). Shortlisted, GSI Helmholtz Centre.",
  keywords: [
    "Gokul R",
    "Hardware Reliability",
    "FPGA",
    "RTL Design",
    "Power Electronics",
    "PCB Design",
    "Edge AI",
    "Fault Tolerance",
    "ISO 26262",
    "IEC 61508",
    "SASTRA University",
    "GSI Helmholtz",
    "Germany MS",
  ],
  authors: [{ name: "Gokul R." }],
  openGraph: {
    title: "Gokul R. — Hardware Reliability & Embedded Systems Engineer",
    description:
      "Building hardware whose arithmetic is as trustworthy as the silicon it switches.",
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
      <body className="antialiased">{children}</body>
    </html>
  );
}
