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
  title: 'Vimala Convent School | Admissions Open 2026',
  description: 'Vimala Convent School - A premier Christian convent school offering quality education from Pre-KG to Higher Secondary with a focus on academic excellence, moral values, and holistic development.',
  keywords: 'Vimala Convent School, Christian school, convent school, admissions 2026, quality education, moral values, holistic development',
  openGraph: {
    title: 'Vimala Convent School | Admissions Open 2026',
    description: 'A premier Christian convent school offering quality education with a focus on academic excellence and moral values.',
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
