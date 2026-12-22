import 'nextra-theme-blog/style.css'
import Head from 'next/head'
import Script from 'next/script'
import { useEffect } from 'react'
import { useRouter } from 'next/router'
import { Analytics } from '@vercel/analytics/react'
import { SpeedInsights } from '@vercel/speed-insights/react'

import '../styles/main.css'


export default function Nextra({ Component, pageProps }) {
  const router = useRouter()
  useEffect(() => {
    const onRoute = () => {
      if (typeof window !== 'undefined' && window.fbq) {
        window.fbq('track', 'PageView')
      }
      if (typeof window !== 'undefined' && window.ttq) {
        window.ttq.page()
      }
    }
    router.events.on('routeChangeComplete', onRoute)
    return () => router.events.off('routeChangeComplete', onRoute)
  }, [router.events])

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
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1527993999380475');fbq('track','PageView');`}
      </Script>
      <Script id="tiktok-pixel" strategy="afterInteractive">
        {`!function (w, d, t) { w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};ttq.load('DCA5PMJC77U77I7BCRI0');ttq.page();}(window, document, 'ttq');`}
      </Script>
      <Script
        id="adsense"
        strategy="afterInteractive"
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9906652198331948"
        crossOrigin="anonymous"
      />
      <noscript>
        <img height="1" width="1" style={{ display: 'none' }} src="https://www.facebook.com/tr?id=1527993999380475&ev=PageView&noscript=1" alt="" />
      </noscript>
      <Component {...pageProps} />
      <Analytics />
      <SpeedInsights route={router.pathname} />
    </>
  )
}
