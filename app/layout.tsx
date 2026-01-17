import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Gallefied - Immersive Virtual Exhibition',
  description: 'Experience famous artworks in a stunning 3D virtual gallery. Navigate through masterpieces including The Death of Socrates, Starry Night, The Great Wave, and more.',
  keywords: ['3D gallery', 'virtual museum', 'art exhibition', 'Three.js', 'interactive art'],
  authors: [{ name: 'Pratik' }],
  openGraph: {
    title: 'Gallefied - Immersive Virtual Exhibition',
    description: 'Experience famous artworks in a stunning 3D virtual gallery',
    type: 'website',
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gallefied - Immersive Virtual Exhibition',
    description: 'Experience famous artworks in a stunning 3D virtual gallery',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`
        ${inter.className} 
      font-sans
       antialiased
       `}
      >
        {children}
      </body>
    </html>
  );
}
