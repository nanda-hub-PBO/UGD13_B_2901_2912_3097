import './globals.css'

export const metadata = {
  title: {
    default: 'Tessera Maritime',
    template: '%s | Tessera Maritime'
  },
  description: 'Sistem Manajemen Transportasi Laut dan Kargo Terintegrasi',
}

import PlatformLayout from './components/PlatformLayout'

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth">
      <body suppressHydrationWarning>
        <PlatformLayout>{children}</PlatformLayout>
      </body>
    </html>
  )
}
