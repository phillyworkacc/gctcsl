import "@/styles/globals.css"
import "@/styles/site.css"
import type { Metadata } from "next";
import { QuicksandFont } from "./fonts";
import { ModalProvider } from "@/components/Modal/ModalContext";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: 'GTCSL - GLENCROWN TRAINING AND CONSULTING SERVICES LIMITED',
  description:
    'GCTCSL- Defence Capabilities in Space Photo Credit: Meric Dagli Photo Credit: NASA GCTCSL- Unleashing Space & Defence Expertise GCTCSL - Navigating Oil Spill Challenges Nothing Is Impossible With GCTCSL GCTCSL - Stay on top of your Business GCTCSL - Mitigating Financial Crime GCTCSL Enhancing Financial Security Helping clients address & navigate complex challenges. Timely Service […]',
  robots: {
    index: true,
    follow: true,
    "max-image-preview": 'large',
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  alternates: {
    canonical: 'https://gctcsl.com/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://gctcsl.com/',
    siteName: 'GCTCSL',
    title: 'GTCSL - GLENCROWN TRAINING AND CONSULTING SERVICES LIMITED',
    description:
      'GCTCSL- Defence Capabilities in Space Photo Credit: Meric Dagli Photo Credit: NASA GCTCSL- Unleashing Space & Defence Expertise GCTCSL - Navigating Oil Spill Challenges Nothing Is Impossible With GCTCSL GCTCSL - Stay on top of your Business GCTCSL - Mitigating Financial Crime GCTCSL Enhancing Financial Security Helping clients address & navigate complex challenges. Timely Service […]',
    images: [
      {
        url: 'https://gctcsl.com/wp-content/uploads/2022/08/bn6.jpg',
        width: 491,
        height: 686,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GTCSL - GLENCROWN TRAINING AND CONSULTING SERVICES LIMITED',
    description:
      'GCTCSL- Defence Capabilities in Space Photo Credit: Meric Dagli Photo Credit: NASA GCTCSL- Unleashing Space & Defence Expertise GCTCSL - Navigating Oil Spill Challenges Nothing Is Impossible With GCTCSL GCTCSL - Stay on top of your Business GCTCSL - Mitigating Financial Crime GCTCSL Enhancing Financial Security Helping clients address & navigate complex challenges. Timely Service […]',
    images: ['https://gctcsl.com/wp-content/uploads/2022/08/bn6.jpg'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ModalProvider>
      <html lang="en">
        <body className={QuicksandFont.className}>
          {children}
          <Toaster richColors position="top-center" />
        </body>
      </html>
    </ModalProvider>
  );
}
