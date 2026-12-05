import 'nextra-theme-blog/style.css'
import Head from 'next/head'

import '../styles/main.css'


export default function Nextra({ Component, pageProps }) {
  return (
    <>
      <Head>
        <meta name="robots" content="follow, index" />
        <meta name="description" content="WEB NEXTJS PORTFÓLIO ." />
        <meta property="og:site_name" content="Thyago Santos" />
        <meta property="og:description" content="WEB NEXTJS PORTFÓLIO ." />
        <meta property="og:title" content="THYAGO SANTOS ." />
        <meta property="og:image" content="https://thyagosantos.vercel.app/18157066~2.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@thyagomsantos" />
        <meta name="twitter:title" content="THYAGO SANTOS ." />
        <meta name="twitter:description" content="WEB NEXTJS PORTFÓLIO ." />
        <meta name="twitter:image" content="https://thyagosantos.vercel.app/18157066~2.png" />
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
