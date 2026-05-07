import type { Metadata } from "next";
import { Epilogue } from "next/font/google";
import "@/app/globals.css";

const epilogue = Epilogue({
  subsets: ["latin"],
  variable: "--font-epilogue",
});

export const metadata: Metadata = {
  title: "Sabda | Trusted Partner in Mining Operational Technology",
  description: "Sabda delivers reliable operational technology solutions for mining and industrial operations.",
  metadataBase: new URL("https://sabda.local"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${epilogue.className} ${epilogue.variable}`}>{children}</body>
    </html>
  );
}
