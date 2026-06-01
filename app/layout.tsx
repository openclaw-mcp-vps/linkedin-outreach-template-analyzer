import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LinkedIn Outreach Template Analyzer',
  description: 'Analyze LinkedIn message templates for response rates, get AI-powered improvements, and A/B test your outreach campaigns.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="837bfa29-1e50-4b2b-ac82-dbff76e7dbf4"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
