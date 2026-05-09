import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { I18nProvider } from '@/lib/i18n'
import { HowToProvider } from '@/lib/howToContext'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { CookieBanner } from '@/components/CookieBanner'
import { HowToDrawer } from '@/components/HowToDrawer'
import { HowToLayout } from '@/components/HowToLayout'
import { FeedbackWidget } from '@/components/FeedbackWidget'
import { PaywallBanner } from '@/components/PaywallBanner'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'ガソリン代計算ツール | ドライブ費用を無料で即計算',
  description: '距離・燃費・ガソリン代を入力するだけでドライブ費用を即計算。有料道路代にも対応。Googleマップ経路確認リンク付き。登録不要・完全無料。',
  openGraph: {
    title: 'ガソリン代計算ツール | ドライブ費用を無料で即計算',
    description: '距離・燃費・ガソリン代からドライブ費用を即計算。',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className={inter.variable}>
      <body className="min-h-screen bg-gray-50 font-sans">
        <I18nProvider>
          <HowToProvider>
            <HowToLayout>
              <Header />
              {children}
              <Footer />
            </HowToLayout>
            <HowToDrawer />
            <FeedbackWidget />
            <PaywallBanner />
            <CookieBanner />
          </HowToProvider>
        </I18nProvider>
      </body>
    </html>
  )
}
