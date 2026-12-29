import SmoothScroll from '@/components/SmoothScroll'
import 'lenis/dist/lenis.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  icons: {
    icon: ['/favicons/icon-32.png', '/favicons/icon-512.png'],
    apple: '/favicons/icon-180.png',
  },
  title: {
    default: 'Mohammed El Ouazzani | Full-Stack Developer',
    template: '%s | Mohammed El Ouazzani',
  },
  description: 'Portfolio of Mohammed El Ouazzani, a full-stack developer and artificial intelligence student working on web and mobile apps, software systems and 3D games.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{'.scroll-reveal > div { opacity:1!important;transform:none!important }'}</style></noscript>
        <div className="curtain" aria-hidden="true">
          {[2,1,0,1,2].map((delay,i) => <i key={i} style={{ animationDelay: (1.32 + delay*.21)+'s' }} />)}
        </div>
        <SmoothScroll />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
