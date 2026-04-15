import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Social Sling | Digital Marketing Agency",
  description: "Grow your business with professional social media marketing.",
  icons: {
    icon: "/social.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#020603] text-white antialiased">
        {children}
      </body>
    </html>
  );
}