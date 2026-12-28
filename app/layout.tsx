import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/Sidebar'
import MobileNav from '@/components/MobileNav'

export const metadata: Metadata = {
  title: 'KURSTO Dashboard',
  description: 'Business dashboard for KURSTO',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Questrial&family=Racing+Sans+One&display=swap" rel="stylesheet" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
      </head>
      <body className="bg-kursto-light text-kursto-text font-questrial">
        {/* Mobile Navigation */}
        <div className="md:hidden fixed top-0 left-0 right-0 z-50">
          <MobileNav />
        </div>

        {/* Main Layout */}
        <div className="flex h-screen pt-16 md:pt-0">
          {/* Desktop Sidebar */}
          <div className="hidden md:block md:w-64 md:fixed md:left-0 md:top-0 md:h-screen md:overflow-auto">
            <Sidebar />
          </div>

          {/* Main Content */}
          <main className="flex-1 overflow-auto w-full md:ml-64">
            {children}
          </main>
        </div>

        {/* Mobile Sidebar - Hidden by default, shown via modal */}
        <div className="md:hidden">
          <div id="mobile-sidebar-portal"></div>
        </div>
      </body>
    </html>
  )
}
