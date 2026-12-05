import 'nextra-theme-blog/style.css'
import Head from 'next/head'

import '../styles/main.css'


export default function Nextra({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="robots" content="follow, index" />
        <meta name="description" content="WEB NEXTJS PORTFÓLIO ." />
        <meta key="og-site-name" property="og:site_name" content="Thyago Santos" />
        <meta key="og-description" property="og:description" content="WEB NEXTJS PORTFÓLIO ." />
        <meta key="og-title" property="og:title" content="THYAGO SANTOS ." />
        <meta key="og-image" property="og:image" content="https://thyagosantos.vercel.app/18157066~2.png" />
        <meta key="twitter-card" name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@thyagomsantos" />
        <meta key="twitter-title" name="twitter:title" content="THYAGO SANTOS ." />
        <meta key="twitter-description" name="twitter:description" content="WEB NEXTJS PORTFÓLIO ." />
        <meta key="twitter-image" name="twitter:image" content="https://thyagosantos.vercel.app/18157066~2.png" />
        <link
          rel="alternate"
          type="application/rss+xml"
          title="RSS"
          href="/feed.xml"
        />
        <link
          rel="preload"
          href="/fonts/Inter-roman.latin.var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </Head>
      <Component {...pageProps} />
    </>
  )
}
