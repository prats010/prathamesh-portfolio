import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prathamesh Bhamare | Portfolio",
  description:
    "AI/ML enthusiast building intelligent solutions. Explore my projects in machine learning, data science, and full-stack development.",
  keywords: [
    "Prathamesh Bhamare",
    "AI",
    "Machine Learning",
    "Portfolio",
    "Data Science",
    "Python",
    "React",
  ],
  openGraph: {
    title: "Prathamesh Bhamare | Portfolio",
    description:
      "AI/ML enthusiast building intelligent solutions. Explore my projects in machine learning, data science, and full-stack development.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-black text-white font-sans">
        {children}
      </body>
    </html>
  );
}
