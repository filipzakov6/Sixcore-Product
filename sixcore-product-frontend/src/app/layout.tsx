import "./globals.css";
import { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata = {
  title: "Zweet",
  description: "Modern social app using Next.js, just like Twitter",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          <Navbar />
          <main className="max-w-3xl mx-auto mt-6 p-4">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}