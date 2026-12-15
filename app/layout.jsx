import { Poppins } from 'next/font/google'
import Script from 'next/script'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { SITE_URL, BRAND, ALLOW_INDEXING } from '@/lib/site'
import './globals.css'

const poppins = Poppins({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-poppins', display: 'swap' })
const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'CA Mitra – Connecting Chartered Accountants & CA Firms', template: '%s | CA Mitra' },
  description: 'Connect with CA firms across India through CA Mitra. Discover professional networking, practice management software, digital growth, education and events.',
  applicationName: BRAND.name,
  authors: [{ name: BRAND.parent }],
  publisher: BRAND.parent,
  formatDetection: { telephone: false, email: false, address: false },
  robots: ALLOW_INDEXING ? undefined : { index: false, follow: true },
}

export const viewport = { themeColor: '#141B4D', width: 'device-width', initialScale: 1 }

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={poppins.variable}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
            <Script id="ga" strategy="lazyOnload">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
          </>
        )}
      </body>
    </html>
  )
}
