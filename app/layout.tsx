import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Awan Mbengi Jogja | Coffee & Tea with Soul Since 2007",
  description: "Tempat menikmati kopi, teh, makanan rumahan, dan suasana malam Jogja yang hangat sejak 2007. Jl. Kaliurang KM 9, Sleman, Yogyakarta.",
  keywords: "awan mbengi, kopi jogja, coffee jogja, teh jogja, tempat nongkrong jogja, kaliurang, sleman",
  openGraph: {
    title: "Awan Mbengi Jogja | Coffee & Tea with Soul Since 2007",
    description: "Bukan sekadar tempat menikmati kopi dan teh. Tempat untuk menikmati malam, cerita, dan suasana Jogja.",
    url: "https://awanmbengijogja.com",
    siteName: "Awan Mbengi Jogja",
    images: [
      {
        url: "/images/logo.jpg",
        width: 800,
        height: 600,
        alt: "Awan Mbengi Jogja",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Awan Mbengi Jogja | Coffee & Tea with Soul Since 2007",
    description: "Tempat menikmati kopi, teh, makanan rumahan, dan suasana malam Jogja yang hangat sejak 2007.",
  },
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <SmoothScrollProvider>
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <Footer />
          <WhatsAppButton />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
