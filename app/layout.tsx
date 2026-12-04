import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Learnopeer - Find a study partner who keeps you going",
  description:
    "Get matched with a learner who studies what you study, agree on a plan together and keep each other showing up every day.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
