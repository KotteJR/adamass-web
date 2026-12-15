import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ButtonLink, Wordmark } from "@/components/ui";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Page not found · Adamass",
  robots: { index: false },
};

/** A URL that matches nothing, in the new site's type and colours. The copy is the previous site's. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${geistSans.variable} antialiased`}>
      <body className="flex min-h-svh flex-col items-start justify-center gap-6 px-6 sm:px-10">
        <Wordmark />
        <h1 className="text-3xl font-medium tracking-[-0.02em]">This page does not exist.</h1>
        <ButtonLink href="/">Adamass home</ButtonLink>
      </body>
    </html>
  );
}
