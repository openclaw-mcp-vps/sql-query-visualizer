import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SQL Query Visualizer — Turn SQL into Visual Flowcharts',
  description: 'Convert complex SQL queries into easy-to-understand visual diagrams showing joins, filters, and data flow. Built for backend developers and data analysts.',
  keywords: 'SQL visualizer, SQL flowchart, SQL diagram, query visualization, SQL parser',
  openGraph: {
    title: 'SQL Query Visualizer — Turn SQL into Visual Flowcharts',
    description: 'Convert complex SQL queries into easy-to-understand visual diagrams showing joins, filters, and data flow.',
    type: 'website'
  }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="fd0f4710-e609-48fc-8e2f-4c5dabf79ff9"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
