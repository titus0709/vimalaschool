import type { Metadata } from 'next'
import { Poppins, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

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
  title: 'Vimala Mat Hr Sec School | Admissions Open 2026',
  description: 'Vimala Mat Hr Sec School - A school offering quality education from Pre-KG to Higher Secondary with a focus on academic excellence, moral values, and holistic development.',
  keywords: 'Vimala Mat Hr Sec School, Schools in Chennimalai, admissions 2026, Best school in chennimalai, School in chennimalai, holistic development',
  openGraph: {
    title: 'Vimala Mat Hr Sec School | Admissions Open 2026',
    description: 'A school offering quality education with a focus on academic excellence and moral values.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${inter.variable} bg-background`}>
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
