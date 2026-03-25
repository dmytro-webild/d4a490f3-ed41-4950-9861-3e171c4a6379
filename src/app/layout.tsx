import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Best Budz Smoke Shop | Premium Products & Expert Guidance',
  description: 'Experience premium service at Best Budz Smoke Shop. Discover curated products, knowledgeable staff, and a welcoming atmosphere. Visit us today!',
  keywords: ["smoke shop, vape shop, cannabis accessories, CBD, local smoke shop, premium smoke products, expert guidance, Best Budz"],
  openGraph: {
    "title": "Best Budz Smoke Shop | Premium Products & Expert Guidance",
    "description": "Experience premium service at Best Budz Smoke Shop. Discover curated products, knowledgeable staff, and a welcoming atmosphere. Visit us today!",
    "url": "https://www.bestbudzsmokeshop.com",
    "siteName": "Best Budz Smoke Shop",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/hand-marijuana-leaves_1150-12595.jpg",
        "alt": "Best Budz Smoke Shop Interior"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Best Budz Smoke Shop | Premium Products & Expert Guidance",
    "description": "Experience premium service at Best Budz Smoke Shop. Discover curated products, knowledgeable staff, and a welcoming atmosphere. Visit us today!",
    "images": [
      "http://img.b2bpic.net/free-photo/hand-marijuana-leaves_1150-12595.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
