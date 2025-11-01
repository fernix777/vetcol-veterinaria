import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#1e4a5f',
};

export const metadata: Metadata = {
  title: {
    default: 'Veterinaria Vetcol | Cuidado profesional para tus mascotas',
    template: '%s | Veterinaria Vetcol',
  },
  description:
    'Clínica veterinaria en Rafael Castillo, La Matanza. Atención profesional para tus mascotas con servicios de consulta, vacunación, cirugía y más. Abiertos de lunes a sábado.',
  keywords: [
    'veterinaria',
    'veterinaria rafael castillo',
    'veterinaria la matanza',
    'clínica veterinaria',
    'veterinario 24 horas',
    'vacunación de mascotas',
    'cirugía veterinaria',
    'ecografías veterinarias',
    'acupuntura veterinaria',
  ],
  authors: [{ name: 'Veterinaria Vetcol' }],
  creator: 'Veterinaria Vetcol',
  publisher: 'Veterinaria Vetcol',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: 'https://veterinariavetcol.com',
    siteName: 'Veterinaria Vetcol',
    title: 'Veterinaria Vetcol | Cuidado profesional para tus mascotas',
    description:
      'Atención veterinaria integral en Rafael Castillo. Consultas, vacunación, cirugía y más servicios para el cuidado de tu mascota.'
  },
  twitter: {
    card: 'summary',
    title: 'Veterinaria Vetcol | Cuidado profesional para tus mascotas',
    description:
      'Atención veterinaria integral en Rafael Castillo. Consultas, vacunación, cirugía y más servicios para el cuidado de tu mascota.',
    creator: '@veterinariavetcol',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png' }],
  },
  manifest: '/site.webmanifest',
  metadataBase: new URL('https://veterinariavetcol.com'),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} font-sans`}>
      <head>
        <link rel="canonical" href="https://veterinariavetcol.com" />
        <meta name="geo.region" content="AR-B" />
        <meta name="geo.placename" content="Rafael Castillo" />
        <meta name="geo.position" content="-34.688;-58.640" />
        <meta name="ICBM" content="-34.688, -58.640" />
      </head>
      <body className={`${inter.className} antialiased bg-gray-50 text-gray-900`}>
        <div className="min-h-screen flex flex-col">{children}</div>
      </body>
    </html>
  );
}