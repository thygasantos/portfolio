import { useState } from 'react'
import Head from 'next/head'
import {
  brl,
  comDescontoOfertas,
  gruposOfertas,
  pct,
  statsOfertas
} from '../lib/ofertas'
import styles from '../styles/links.module.css'

const ordenadas = [...comDescontoOfertas].sort(
  (a, b) => pct(b.preco, b.precoAntigo) - pct(a.preco, a.precoAntigo)
)

const destaques = []
const catsVistas = new Set()
for (const o of ordenadas) {
  if (!catsVistas.has(o.categoria)) {
    catsVistas.add(o.categoria)
    destaques.push(o)
  }
  if (destaques.length === 4) break
}
for (const o of ordenadas) {
  if (destaques.length >= 4) break
  if (!destaques.some((d) => d.id === o.id)) destaques.push(o)
}

const SITE = 'https://thyagosantos.vercel.app'
const SHARE = SITE + '/links'
const TEXTO = 'Ofertas conferidas no Mercado Livre, com desconto real: '

const wa = 'https://wa.me/?text=' + encodeURIComponent(TEXTO + SHARE)
const tg =
  'https://t.me/share/url?url=' +
  encodeURIComponent(SHARE) +
  '&text=' +
  encodeURIComponent(TEXTO)
const xShare =
  'https://twitter.com/intent/tweet?text=' +
  encodeURIComponent(TEXTO) +
  '&url=' +
  encodeURIComponent(SHARE)

const SOCIAIS = [
  { nome: 'Ofertas', nota: 'curadoria atualizada', href: '/ofertas' },
  { nome: 'Blog', nota: 'tecnologia e informação', href: '/posts' },
  { nome: 'ON-APP', nota: 'projeto', href: 'https://onapp.vercel.app' },
  {
    nome: 'Match-Three',
    nota: 'jogo',
    href: 'https://match-three-blueprint.vercel.app/'
  },
  { nome: 'GitHub', nota: '@thygasantos', href: 'https://github.com/thygasantos' },
  {
    nome: 'Instagram',
    nota: '@thyagomsantos',
    href: 'https://instagram.com/thyagomsantos'
  },
  {
    nome: 'TikTok',
    nota: '@thyagosantosmg',
    href: 'https://www.tiktok.com/@thyagosantosmg'
  },
  {
    nome: 'X / Twitter',
    nota: '@thyagomsantos',
    href: 'https://twitter.com/thyagomsantos'
  }
]

export default function Links() {
  const [copiado, setCopiado] = useState(false)

  const copiar = () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return
    navigator.clipboard.writeText(SHARE).then(
      () => {
        setCopiado(true)
        window.setTimeout(() => setCopiado(false), 2200)
      },
      () => {}
    )
  }

  return (
    <div className={styles.embed}>
      <Head>
        <title>Thyago Santos — ofertas, tecnologia e casa</title>
        <meta
          name="description"
          content="Curadoria de ofertas do Mercado Livre com desconto conferido: tecnologia, casa e presentes. Portfólio de Thyago Santos."
        />
        <meta key="og-site-name" property="og:site_name" content="Thyago Santos" />
        <meta
          key="og-title" property="og:title"
          content="Thyago Santos — ofertas com desconto conferido"
        />
        <meta
          key="og-description" property="og:description"
          content={`${statsOfertas.total} ofertas selecionadas no Mercado Livre, com até ${statsOfertas.maior}% off e preço anterior para comparar.`}
        />
        <meta property="og:url" content={SHARE} />
        <meta property="og:type" content="website" />
        <meta key="og-image" property="og:image" content={SITE + '/18157066~2.png'} />
        <meta key="twitter-card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter-title" name="twitter:title" content="Thyago Santos — ofertas com desconto conferido" />
        <meta key="twitter-description" name="twitter:description" content={`${statsOfertas.total} ofertas selecionadas no Mercado Livre, com até ${statsOfertas.maior}% off e preço anterior para comparar.`} />
        <meta key="twitter-image" name="twitter:image" content={SITE + '/18157066~2.png'} />
      </Head>

      <section className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>Portfólio · Curadoria de ofertas</span>
          <h1 className={styles.title}>Thyago Santos</h1>
          <p className={styles.lead}>
            Tecnologia, casa e presentes escolhidos por desconto real no Mercado
            Livre. Cada oferta entra com foto, preço atual e preço anterior —
            sem &ldquo;desconto de vitrine&rdquo;.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="/ofertas">
              Ver as {statsOfertas.total} ofertas →
            </a>
            <a className={styles.ghost} href="/posts">
              Ler o blog
            </a>
          </div>
          <div className={styles.stats}>
            <span className={styles.stat}>
              <b>{statsOfertas.total}</b> ofertas
            </span>
            <span className={styles.stat}>
              até <b>{statsOfertas.maior}% off</b>
            </span>
            <span className={styles.stat}>
              <b>{statsOfertas.comFrete}</b> com frete grátis
            </span>
          </div>
        </div>
        <aside className={styles.heroCard}>
          <div>
            <div className={styles.mono}>TS</div>
            <div className={styles.heroCardTitle}>Curadoria de fim de ano</div>
            <p className={styles.heroCardText}>
              Seleção revisada em dezembro de 2026, com foco no que vende e no
              que vale o presente.
            </p>
          </div>
          <div className={styles.trust}>
            <span>✓ Preço conferido antes de publicar</span>
            <span>✓ Compra direto no Mercado Livre</span>
            <span>✓ Você paga o mesmo preço da loja</span>
          </div>
        </aside>
      </section>

      <div className={styles.head}>
        <h2 className={styles.headTitle}>Destaques de hoje</h2>
        <span className={styles.headNote}>maiores descontos por categoria</span>
      </div>
      <div className={styles.deals}>
        {destaques.map((o) => {
          const d = pct(o.preco, o.precoAntigo)
          return (
            <a
              key={o.id}
              className={styles.deal}
              href={o.link}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
            >
              <div className={styles.dealThumb}>
                <img src={o.imagem} alt={o.titulo} loading="lazy" />
                {d ? <span className={styles.dealOff}>-{d}%</span> : null}
                {o.frete ? (
                  <span className={styles.dealFrete}>Frete grátis</span>
                ) : null}
              </div>
              <div className={styles.dealBody}>
                <span className={styles.dealName}>{o.titulo}</span>
                <span className={styles.dealPrices}>
                  <span className={styles.dealPrice}>{brl(o.preco)}</span>
                  {o.precoAntigo ? (
                    <span className={styles.dealOld}>{brl(o.precoAntigo)}</span>
                  ) : null}
                </span>
                <span className={styles.dealCta}>Ver oferta →</span>
              </div>
            </a>
          )
        })}
      </div>
      <a className={styles.more} href="/ofertas">
        Ver todas as {statsOfertas.total} ofertas
      </a>

      <section className={styles.catWrap}>
        <div className={styles.catHead}>
          <h2 className={styles.blockTitle}>Explorar por categoria</h2>
          <span className={styles.headNote}>abre já filtrado em /ofertas</span>
        </div>
        <div className={styles.cats}>
          {gruposOfertas.map((g) => (
            <a
              key={g.id}
              className={styles.catPill}
              href={`/ofertas?cat=${g.id}`}
            >
              <span>{g.nome}</span>
              <b>{g.itens.length}</b>
            </a>
          ))}
        </div>
      </section>

      <section className={styles.split}>
        <div>
          <h2 className={styles.blockTitle}>O que eu faço</h2>
          <p className={styles.blockText}>
            Acompanho preços no Mercado Livre e monto uma lista enxuta do que
            realmente compensa: tecnologia de uso diário, cozinha, casa e
            presentes que duram.
          </p>
          <ul className={styles.bullets}>
            <li>Entrada só com desconto real sobre o preço anterior</li>
            <li>Foco em produto com histórico de venda, não em novidade</li>
            <li>Lista revisada e reorganizada por categoria</li>
            <li>Link direto para a loja, sem intermediário</li>
          </ul>
        </div>
        <div>
          <h2 className={styles.blockTitle}>Onde me encontrar</h2>
          <div className={styles.social}>
            {SOCIAIS.map((s) => (
              <a
                key={s.nome}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel={
                  s.href.startsWith('http') ? 'noopener noreferrer' : undefined
                }
              >
                <span>{s.nome}</span>
                <small>{s.nota}</small>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.share}>
        <h2 className={styles.blockTitle}>Compartilhe esta página</h2>
        <p className={styles.blockText}>
          Mande para quem está procurando presente ou quer economizar. A lista
          abre direto no navegador, sem app e sem cadastro.
        </p>
        <div className={styles.shareRow}>
          <a
            className={styles.shareBtn}
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          <a
            className={styles.shareBtn}
            href={tg}
            target="_blank"
            rel="noopener noreferrer"
          >
            Telegram
          </a>
          <a
            className={styles.shareBtn}
            href={xShare}
            target="_blank"
            rel="noopener noreferrer"
          >
            X / Twitter
          </a>
          <button type="button" className={styles.shareBtn} onClick={copiar}>
            {copiado ? 'Link copiado ✓' : 'Copiar link'}
          </button>
        </div>
      </section>

      <p className={styles.nota}>
        Esta página contém links de afiliado do Mercado Livre. Você paga o mesmo
        preço da loja e o autor recebe uma pequena comissão. Preços e
        disponibilidade podem mudar sem aviso — vale conferir na página do
        produto antes de comprar.
      </p>
    </div>
  )
}
