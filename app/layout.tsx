import type { Metadata } from 'next'
import { Inter, Noto_Sans_SC, Noto_Serif_SC } from 'next/font/google'
import AppShell from '@/components/layout/AppShell'
import ClientLayout from '@/components/layout/ClientLayout'
import { profile } from '@/data/profile'
import { siteUrl } from '@/data/site'
import './globals.css'

// 自托管字体（next/font）：去掉对 fonts.googleapis.com 的渲染阻塞请求，
// 国内访问不再卡字体；display=swap 与原先行为一致。
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})
const notoSansSC = Noto_Sans_SC({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-noto-sans-sc',
})
const notoSerifSC = Noto_Serif_SC({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-noto-serif-sc',
})

const title = `${profile.name} · ${profile.nameZh} — ${profile.title}`
const description = `${profile.name}, ${profile.affiliation}. Research: computational photography, 3D reconstruction, neural rendering.`

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: ['Rui Li', '李睿', 'Computational Photography', '3D Reconstruction', 'Neural Rendering', 'KAUST'],
  openGraph: {
    type: 'website',
    url: '/',
    siteName: `${profile.name} · ${profile.nameZh}`,
    title,
    description,
    images: [{ url: '/avatar.png', width: 135, height: 135, alt: profile.name }],
  },
  twitter: {
    card: 'summary',
    title,
    description,
    images: ['/avatar.png'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full antialiased ${inter.variable} ${notoSansSC.variable} ${notoSerifSC.variable}`}>
      <body className="min-h-full flex flex-col bg-surface">
        <AppShell>
          <ClientLayout>{children}</ClientLayout>
        </AppShell>
      </body>
    </html>
  )
}
