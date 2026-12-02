import Head from 'next/head'
import ofertas from '../data/ofertas.json'
import styles from '../styles/ofertas.module.css'

const NOMES = { mercadolivre: 'Mercado Livre', shopee: 'Shopee' }

const brl = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)

const pctDesconto = (preco, antigo) => {
  if (!antigo || antigo <= preco) return null
  return Math.round((1 - preco / antigo) * 100)
}

export default function OfertasPage() {
  return (
    <div className={styles.page}>
      <Head>
        <title>Ofertas | Thyago Santos</title>
        <meta
          name="description"
          content="Selecao de ofertas com links de afiliado do Mercado Livre."
        />
      </Head>
      <main className={styles.wrap}>
        <div className={styles.top}>
          <a className={styles.back} href="/">
            &larr; Thyago Santos
          </a>
          <span className={styles.badge}>Ofertas</span>
        </div>

        <h1 className={styles.title}>
          Ofertas que valem <span>o clique</span>
        </h1>
        <p className={styles.sub}>
          Produtos escolhidos a dedo, com preco conferido. Os links sao de
          afiliado: voce paga o mesmo e eu recebo uma pequena comissao.
        </p>

        {ofertas.length === 0 ? (
          <div className={styles.empty}>
            Nenhuma oferta aqui ainda. Volte em breve.
          </div>
        ) : (
          <div className={styles.grid}>
            {ofertas.map((o) => {
              const d = pctDesconto(o.preco, o.precoAntigo)
              return (
                <a
                  key={o.id}
                  href={o.link}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className={styles.card}
                >
                  <div className={styles.thumb}>
                    {o.imagem ? (
                      <img src={o.imagem} alt={o.titulo} loading="lazy" />
                    ) : (
                      <span>{o.emoji || '\u{1F6D2}'}</span>
                    )}
                    {d ? <span className={styles.desconto}>-{d}%</span> : null}
                    {o.exemplo ? (
                      <span className={styles.exemplo}>EXEMPLO</span>
                    ) : null}
                  </div>
                  <div className={styles.body}>
                    <span className={styles.loja}>
                      {NOMES[o.loja] || o.loja}
                    </span>
                    <h2 className={styles.nome}>{o.titulo}</h2>
                    <div className={styles.precos}>
                      <span className={styles.preco}>{brl(o.preco)}</span>
                      {o.precoAntigo ? (
                        <span className={styles.antigo}>
                          {brl(o.precoAntigo)}
                        </span>
                      ) : null}
                    </div>
                    <span className={styles.cta}>Ver oferta</span>
                  </div>
                </a>
              )
            })}
          </div>
        )}

        <p className={styles.nota}>
          Precos e disponibilidade podem mudar sem aviso. Confira sempre na
          loja antes de comprar.
        </p>
      </main>
    </div>
  )
}
