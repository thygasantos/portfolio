import { useEffect, useMemo, useState } from 'react'
import Head from 'next/head'
import {
  brl,
  comDescontoOfertas,
  gruposOfertas,
  listaOfertas,
  pct,
  statsOfertas
} from '../lib/ofertas'
import styles from '../styles/ofertas.module.css'

const SITE = 'https://thyagosantos.vercel.app'

const poolDestaques = [...comDescontoOfertas]
  .sort((a, b) => pct(b.preco, b.precoAntigo) - pct(a.preco, a.precoAntigo))
  .slice(0, 24)

const embaralhar = (arr) => {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const t = a[i]
    a[i] = a[j]
    a[j] = t
  }
  return a
}

const normalizar = (texto) =>
  texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

const trackOffer = (o) => {
  if (typeof window === 'undefined') return
  if (window.fbq) {
    window.fbq('trackCustom', 'OfferClick', {
      content_name: o.titulo,
      content_category: o.categoria,
      value: o.preco,
      currency: 'BRL'
    })
  }
  if (window.ttq) {
    window.ttq.track('ClickButton', {
      content_name: o.titulo,
      content_category: o.categoria,
      value: o.preco,
      currency: 'BRL'
    })
  }
}

function Cartao({ o, big }) {
  const d = pct(o.preco, o.precoAntigo)
  return (
    <a
      href={o.link}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      onClick={() => trackOffer(o)}
      className={big ? styles.card + ' ' + styles.big : styles.card}
    >
      <div className={styles.thumb}>
        <img src={o.imagem} alt={o.titulo} loading="lazy" />
        {d ? <span className={styles.desconto}>-{d}%</span> : null}
        {o.frete ? <span className={styles.frete}>Frete grátis</span> : null}
      </div>
      <div className={styles.body}>
        <span className={styles.loja}>Mercado Livre</span>
        <div className={styles.nome}>{o.titulo}</div>
        <div className={styles.precos}>
          <span className={styles.preco}>{brl(o.preco)}</span>
          {o.precoAntigo ? (
            <span className={styles.antigo}>{brl(o.precoAntigo)}</span>
          ) : null}
        </div>
        {o.precoAntigo && o.precoAntigo > o.preco ? (
          <span className={styles.economia}>
            Economize {brl(o.precoAntigo - o.preco)}
          </span>
        ) : null}
        <span className={styles.cta}>Ver oferta</span>
      </div>
    </a>
  )
}

export default function Ofertas() {
  const [ativo, setAtivo] = useState('todas')
  const [busca, setBusca] = useState('')
  const [ordem, setOrdem] = useState('desconto')
  const [freteGratis, setFreteGratis] = useState(false)
  const [destaques, setDestaques] = useState(poolDestaques.slice(0, 6))
  const [cupomCopiado, setCupomCopiado] = useState(false)

  useEffect(() => {
    setDestaques(embaralhar(poolDestaques).slice(0, 6))
    const params = new URLSearchParams(window.location.search)
    const cat = params.get('cat')
    if (cat && gruposOfertas.some((g) => g.id === cat)) {
      setAtivo(cat)
    }
  }, [])

  const selecionarCategoria = (id) => {
    setAtivo(id)
    if (typeof window === 'undefined') return
    const url = new URL(window.location.href)
    if (id === 'todas') {
      url.searchParams.delete('cat')
    } else {
      url.searchParams.set('cat', id)
    }
    window.history.replaceState(null, '', url.pathname + url.search)
  }

  const copiarCupom = async () => {
    try {
      await navigator.clipboard.writeText('DESCONTONAHORA')
      setCupomCopiado(true)
      window.setTimeout(() => setCupomCopiado(false), 2500)
    } catch (e) {}
  }

  const termo = normalizar(busca.trim())
  const destaqueIds = useMemo(
    () => new Set(destaques.map((o) => o.id)),
    [destaques]
  )
  const mostrarDestaques =
    ativo === 'todas' && !termo && !freteGratis && ordem === 'desconto' && destaques.length > 0

  const grade = useMemo(() => {
    let base =
      ativo === 'todas'
        ? listaOfertas
        : listaOfertas.filter((o) => o.categoria === ativo)

    if (freteGratis) {
      base = base.filter((o) => o.frete)
    }

    if (mostrarDestaques) {
      base = base.filter((o) => !destaqueIds.has(o.id))
    }

    if (termo) {
      const palavras = termo.split(/\s+/).filter(Boolean)
      base = base.filter((o) => {
        const alvo = normalizar(o.titulo)
        return palavras.every((p) => alvo.includes(p))
      })
    }

    const ordenada = [...base]
    if (ordem === 'menor-preco') {
      ordenada.sort((a, b) => a.preco - b.preco)
    } else if (ordem === 'frete') {
      ordenada.sort(
        (a, b) =>
          (b.frete ? 1 : 0) - (a.frete ? 1 : 0) ||
          (pct(b.preco, b.precoAntigo) || 0) -
            (pct(a.preco, a.precoAntigo) || 0)
      )
    } else {
      ordenada.sort(
        (a, b) =>
          (pct(b.preco, b.precoAntigo) || 0) -
          (pct(a.preco, a.precoAntigo) || 0)
      )
    }
    return ordenada
  }, [ativo, destaqueIds, freteGratis, mostrarDestaques, ordem, termo])

  const totalExibido = mostrarDestaques ? listaOfertas.length : grade.length
  const grupoAtual = gruposOfertas.find((g) => g.id === ativo)
  const titulo =
    ativo === 'todas' ? 'Todas as ofertas' : grupoAtual ? grupoAtual.nome : 'Ofertas'

  return (
    <div className={styles.embed}>
      <Head>
        <title>Ofertas do Mercado Livre — Thyago Santos</title>
        <meta
          name="description"
          content={`${statsOfertas.total} ofertas conferidas no Mercado Livre com até ${statsOfertas.maior}% off: tecnologia, cozinha, casa e presentes.`}
        />
        <meta
          key="og-title" property="og:title"
          content="Ofertas conferidas no Mercado Livre — Thyago Santos"
        />
        <meta
          key="og-description" property="og:description"
          content={`${statsOfertas.total} ofertas selecionadas com até ${statsOfertas.maior}% off e ${statsOfertas.comFrete} opções com frete grátis.`}
        />
        <meta property="og:url" content={SITE + '/ofertas'} />
        <meta property="og:type" content="website" />
        <meta key="og-image" property="og:image" content={SITE + '/18157066~2.png'} />
        <meta key="twitter-card" name="twitter:card" content="summary_large_image" />
        <meta key="twitter-title" name="twitter:title" content="Ofertas conferidas no Mercado Livre — Thyago Santos" />
        <meta key="twitter-description" name="twitter:description" content={`${statsOfertas.total} ofertas selecionadas com até ${statsOfertas.maior}% off e ${statsOfertas.comFrete} opções com frete grátis.`} />
      </Head>

      <section className={styles.hero}>
        <span className={styles.pill}>Edição fim de ano 2026</span>
        <h2 className={styles.heroTitle}>
          Presentes que valem <span>o clique</span>
        </h2>
        <p className={styles.heroText}>
          Presentes, tecnologia, cozinha e casa com desconto conferido no
          Mercado Livre. Escolha, clique e compre direto na loja.
        </p>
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
        <div className={styles.heroCtas}>
          <a className={styles.heroCta} href="#todas-ofertas">
            Ver todas as ofertas
          </a>
          <a
            className={styles.heroShare}
            href="https://wa.me/?text=Olha%20essas%20ofertas%20do%20Mercado%20Livre%3A%20https%3A%2F%2Fthyagosantos.vercel.app%2Fofertas"
            target="_blank"
            rel="noopener noreferrer"
          >
            Compartilhar no WhatsApp
          </a>
        </div>
      </section>

      <section className={styles.cupom} aria-label="Cupom de desconto Mercado Livre">
        <div className={styles.cupomTexto}>
          <span className={styles.cupomPill}>Cupom da comunidade</span>
          <strong>+30% OFF pelo meu link</strong>
          <span className={styles.cupomDetalhe}>
            Compra mínima de R$ 1 · desconto máximo de R$ 500 · enquanto
            durarem os estoques. Válido nos produtos participantes — o
            desconto aparece ao usar o código na compra.
          </span>
        </div>
        <button
          type="button"
          className={styles.cupomCodigo}
          onClick={copiarCupom}
          aria-label="Copiar código DESCONTONAHORA"
        >
          <span className={styles.cupomValor}>DESCONTONAHORA</span>
          <small>{cupomCopiado ? 'Copiado' : 'Toque para copiar'}</small>
        </button>
      </section>

      <div className={styles.filtros}>
        <button
          type="button"
          aria-pressed={ativo === 'todas'}
          onClick={() => selecionarCategoria('todas')}
          className={ativo === 'todas' ? styles.filtroAtivo : styles.filtro}
        >
          Todas <b>{statsOfertas.total}</b>
        </button>
        {gruposOfertas.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={ativo === g.id}
            onClick={() => selecionarCategoria(g.id)}
            className={ativo === g.id ? styles.filtroAtivo : styles.filtro}
          >
            {g.nome} <b>{g.itens.length}</b>
          </button>
        ))}
      </div>

      <div className={styles.controls}>
        <input
          type="search"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Buscar produto ou marca (ex.: JBL, air fryer, smartwatch)..."
          aria-label="Buscar oferta"
          className={styles.searchInput}
        />
        <select
          value={ordem}
          onChange={(e) => setOrdem(e.target.value)}
          aria-label="Ordenar ofertas"
          className={styles.sortSelect}
        >
          <option value="desconto">Maior desconto</option>
          <option value="menor-preco">Menor preço</option>
          <option value="frete">Frete grátis primeiro</option>
        </select>
        <label className={styles.freteToggle}>
          <input
            type="checkbox"
            checked={freteGratis}
            onChange={(e) => setFreteGratis(e.target.checked)}
          />
          Só frete grátis
        </label>
      </div>

      {mostrarDestaques ? (
        <>
          <div className={styles.head}>
            <h3 className={styles.headTitle}>Destaques</h3>
            <span className={styles.headNote}>maiores descontos</span>
          </div>
          <div className={styles.featureRow}>
            {destaques.map((o) => (
              <Cartao key={o.id} o={o} big />
            ))}
          </div>
        </>
      ) : null}

      <div className={styles.head} id="todas-ofertas">
        <h3 className={styles.headTitle}>{titulo}</h3>
        <span className={styles.headNote}>
          {totalExibido} {totalExibido === 1 ? 'oferta' : 'ofertas'} ·
          atualizado em dez/2026
        </span>
      </div>

      {grade.length ? (
        <div className={styles.grid}>
          {grade.map((o) => (
            <Cartao key={o.id} o={o} />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <div>Nenhuma oferta encontrada para &ldquo;{busca}&rdquo;.</div>
          <button
            type="button"
            className={styles.clearBtn}
            onClick={() => {
              setBusca('')
              setFreteGratis(false)
              selecionarCategoria('todas')
            }}
          >
            Limpar filtros
          </button>
        </div>
      )}

      <p className={styles.nota}>
        Preços e disponibilidade podem mudar sem aviso. Links de afiliado: você
        paga o mesmo e o autor recebe uma pequena comissão. Compra, pagamento e entrega são direto no Mercado Livre.
      </p>
    </div>
  )
}
