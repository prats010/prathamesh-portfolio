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
      <body className="min-h-full flex flex-col bg-black text-white font-sans relative">
        {/* Subtle Background Pattern */}
        <div className="fixed inset-0 z-[-1] h-full w-full bg-black bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:32px_32px]">
          {/* Mask to fade out the dots towards the bottom and sides, creating a soft top spotlight */}
          <div className="absolute inset-0 bg-black [mask-image:radial-gradient(ellipse_100%_100%_at_50%_0%,transparent_0%,black_100%)]"></div>
        </div>
        
        {children}
      </body>
    </html>
  );
}
