import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Transcript Blog Generator – Convert Videos to SEO Blog Posts",
  description: "Paste a YouTube URL and get a fully formatted, SEO-optimized blog post in seconds. Perfect for YouTubers, content marketers, and course creators.",
  keywords: "youtube transcript, blog generator, seo blog post, youtube to blog, content repurposing",
  openGraph: {
    title: "YouTube Transcript Blog Generator",
    description: "Convert YouTube videos into SEO-optimized blog posts instantly.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="a8f37041-1cb9-4b61-96e6-0bd0c07bc7b8"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
