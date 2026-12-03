import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Plus_Jakarta_Sans, Zen_Kaku_Gothic_New } from 'next/font/google';
import '@/styles/globals.scss';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-latin',
  display: 'swap',
});

const zenKaku = Zen_Kaku_Gothic_New({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-jp',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.h2works.xyz'),
  title: 'H2works | DX推進・AI活用コンサルティング＆Webエンジニアリングスタジオ',
  description:
    'H2works（エイチツーワークス）は、企業のDX推進・生成AI活用支援から、Next.js / TypeScript / Cloudflare Pages を用いたWebサイト制作・静的化リニューアルまでを一貫して支援する技術スタジオです。',
  applicationName: 'H2works',
  authors: [{ name: 'H2works' }],
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    siteName: 'H2works',
    title: 'H2works | DX推進・AI活用コンサルティング＆Webエンジニアリングスタジオ',
    description:
      '生成AIの業務導入・業務自動化（DX推進）から、堅牢で高速なWeb制作・静的サイト移行まで、エンジニアが設計から実装まで伴走します。',
    type: 'website',
    locale: 'ja_JP',
    url: 'https://www.h2works.xyz',
  },
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'H2works',
  alternateName: ['www.h2works.xyz', 'h2works.xyz'],
  url: 'https://www.h2works.xyz',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={`${plusJakarta.variable} ${zenKaku.variable}`}>
      <body className="position-relative w-100">
        <Script
          src="https://www.googletagmanager.com/gtm.js?id=GTM-WWC3KVXC"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
