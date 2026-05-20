import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Cormorant_Garamond } from "next/font/google";



export const metadata: Metadata = {
  title: 'Dental Relief | Luxury Dental Care by Dr. Plummer',
  description: 'Dental Relief is a luxury dental practice in New Orleans led by Dr. Plummer, offering bespoke, patient-centered care in a serene, artsy environment.',
  openGraph: {
    "title": "Dental Relief | Luxury Dental Care",
    "description": "Luxury dental care with elite clinical precision in New Orleans.",
    "type": "website",
    "siteName": "Dental Relief"
  },
};

const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", subsets: ["latin"], weight: ["400", "600"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${cormorant.variable} antialiased`}>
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
