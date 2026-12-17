import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KnowledgeBase",
  description: "Notes, flashcards, and quizzes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geist.className} min-h-screen bg-background`}>
        <header className="border-b">
          <div className="container mx-auto px-4 h-14 flex items-center">
            <a href="/" className="text-xl font-bold tracking-tight">
              KnowledgeBase
            </a>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
