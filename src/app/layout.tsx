import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Jiya Kumari | Developer Portfolio',
  description: 'Computer Science student, full-stack developer, and AI/ML enthusiast at MAIT Delhi.',
  openGraph: {
    title: 'Jiya Kumari | Developer Portfolio',
    description: 'A portfolio of full-stack projects, experience, and technical interests.',
    type: 'website',
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
