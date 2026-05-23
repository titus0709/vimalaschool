import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { GoogleAnalytics } from '@next/third-parties/google';

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: '--font-heading'
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans'
});



export const metadata: Metadata = {
  title: 'Vimala Matric Higher Secondary School | Chennimalai, Erode',
  description:
    'Vimala Matric Higher Secondary School in Thoppupalayam, Chennimalai – Uthukuli Road, Erode. Quality education from KG to Class 12 in a nurturing environment.',
  keywords: [
    'Vimala Matric School Chennimalai',
    'best school in Erode',
    'matric school Thoppupalayam',
    'higher secondary school Erode',
    'school admission Chennimalai 2025',
  ],
  openGraph: {
    title: 'Vimala Matric Higher Secondary School',
    description: 'Quality education in Chennimalai, Erode, Tamil Nadu.',
    url: 'https://www.vimalaschool.in',
    siteName: 'Vimala Matric Higher Secondary School',
    locale: 'en_IN',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <GoogleAnalytics gaId="G-4CF3QX6RGS" />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
