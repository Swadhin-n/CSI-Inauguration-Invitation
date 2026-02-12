import type { Metadata } from 'next'
import { Inter, Poppins } from 'next/font/google'
import { DottedGlowBackground } from '@/components/ui/dotted-glow-background'

import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const poppins = Poppins({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'CSI Inaugural Ceremony Invitation',
  description: 'Join us for the CSI Club Inaugural Ceremony on February 13th at Pallotti College',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable} dark`}>
      <body className="font-sans antialiased">
        <DottedGlowBackground
          className="pointer-events-none"
          opacity={0.6}
          gap={20}
          radius={2.5}
          colorLightVar="--color-neutral-500"
          glowColorLightVar="--color-neutral-600"
          colorDarkVar="--color-neutral-500"
          glowColorDarkVar="--color-sky-800"
          backgroundOpacity={1}
          speedMin={0.5}
          speedMax={2}
          speedScale={1.5}
        />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  )
}
