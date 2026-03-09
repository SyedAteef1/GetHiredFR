import type { Metadata } from "next";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "GetHireFR - Find Your Dream Job in Just a Few Clicks",
  description: "A recruitment platform designed to connect top talent with companies that are hiring. Simple, fast, and effective.",
  icons: {
    icon: "https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=F05A28&radius=50",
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
        <Toaster position="top-center" />
      </body>
    </html>
  );
}