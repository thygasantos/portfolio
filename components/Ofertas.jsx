import ofertas from '../data/ofertas.json'
import styles from '../styles/ofertas.module.css'

const brl = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)

const pct = (preco, antigo) => {
  if (!antigo || antigo <= preco) return null
  return Math.round((1 - preco / antigo) * 100)
}

function Cartao({ o, big }) {
  const d = pct(o.preco, o.precoAntigo)
  return (
    <a
      href={o.link}
      target="_blank"
      rel="sponsored nofollow noopener noreferrer"
      className={big ? styles.card + ' ' + styles.big : styles.card}
    >
      <div className={styles.thumb}>
        <img src={o.imagem} alt={o.titulo} loading="lazy" />
        {d ? <span className={styles.desconto}>-{d}%</span> : null}
        {o.frete ? <span className={styles.frete}>Frete gratis</span> : null}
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
        <span className={styles.cta}>Ver oferta</span>
      </div>
    </a>
  )
}

export default function Ofertas() {
  const destaques = ofertas.filter((o) => o.destaque).slice(0, 6)
  const resto = ofertas.filter((o) => !o.destaque)
  const maior = ofertas.reduce((m, o) => Math.max(m, pct(o.preco, o.precoAntigo) || 0), 0)
  const comFrete = ofertas.filter((o) => o.frete).length

  return (
    <div className={styles.embed}>
      <section className={styles.hero}>
        <span className={styles.pill}>Edicao fim de ano 2026</span>
        <h2 className={styles.heroTitle}>
          Presentes que valem <span>o clique</span>
        </h2>
        <p className={styles.heroText}>
          Casa, iluminacao, viagem e tecnologia com desconto conferido no
          Mercado Livre. Escolha, clique e compre direto na loja.
        </p>
        <div className={styles.stats}>
          <span className={styles.stat}>
            <b>{ofertas.length}</b> ofertas
          </span>
          <span className={styles.stat}>
            ate <b>{maior}% off</b>
          </span>
          <span className={styles.stat}>
            <b>{comFrete}</b> com frete gratis
          </span>
        </div>
      </section>

      {destaques.length ? (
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

      <div className={styles.head}>
        <h3 className={styles.headTitle}>Todas as ofertas</h3>
        <span className={styles.headNote}>atualizado em dez/2026</span>
      </div>
      <div className={styles.grid}>
        {resto.map((o) => (
          <Cartao key={o.id} o={o} />
        ))}
      </div>

      <p className={styles.nota}>
        Precos e disponibilidade podem mudar sem aviso. Links de afiliado:
        voce paga o mesmo e o autor recebe uma pequena comissao.
      </p>
    </div>
  )
}
