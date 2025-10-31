import { Heebo } from "next/font/google";

import "./globals.css";

const heebo = Heebo({
  variable: "--font-heebo-500",
  weight: ["500", "700"],
  subsets: ["latin"],
});


export const metadata = {
  title: "Wesley's Portfolio",
  description: "Wesley's portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${heebo.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
