import { useState } from 'react'
import ofertas from '../data/ofertas.json'
import styles from '../styles/ofertas.module.css'

const brl = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)

const pct = (preco, antigo) => {
  if (!antigo || antigo <= preco) return null
  return Math.round((1 - preco / antigo) * 100)
}

const CATEGORIAS = [
  { id: 'fones', nome: 'Fones', teste: /fone|headset|buds|airpods/i },
  { id: 'smartwatch', nome: 'Smartwatch', teste: /smartwatch|rel[oó]gio inteligente|watch/i },
  { id: 'som', nome: 'Som', teste: /caixa de som|caixa som|caixinha|alto-falante|boombox/i },
  { id: 'cozinha', nome: 'Cozinha', teste: /air fryer|fritadeira|panela|caçarola|utens[ií]lios|forno/i },
  { id: 'iluminacao', nome: 'Iluminação', teste: /lumin|holofote|poste solar/i },
  { id: 'acessorios', nome: 'Acessórios', teste: /carregador|mochila|garrafa|copo|bolsa|t[eê]nis/i }
]

const categoriaDe = (titulo) => {
  const achou = CATEGORIAS.find((c) => c.teste.test(titulo))
  return achou ? achou.id : 'outros'
}

const lista = ofertas.map((o) => ({ ...o, categoria: categoriaDe(o.titulo) }))

const grupos = CATEGORIAS.map((c) => ({
  id: c.id,
  nome: c.nome,
  itens: lista.filter((o) => o.categoria === c.id)
})).filter((g) => g.itens.length > 0)

const outros = lista.filter((o) => o.categoria === 'outros')
if (outros.length) {
  grupos.push({ id: 'outros', nome: 'Mais', itens: outros })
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
  const [ativo, setAtivo] = useState('todas')

  const destaques =
    ativo === 'todas' ? lista.filter((o) => o.destaque).slice(0, 6) : []
  const grade =
    ativo === 'todas'
      ? lista.filter((o) => !o.destaque)
      : lista.filter((o) => o.categoria === ativo)
  const total = ativo === 'todas' ? lista.length : grade.length
  const titulo =
    ativo === 'todas'
      ? 'Todas as ofertas'
      : grupos.find((g) => g.id === ativo).nome
  const maior = lista.reduce(
    (m, o) => Math.max(m, pct(o.preco, o.precoAntigo) || 0),
    0
  )
  const comFrete = lista.filter((o) => o.frete).length

  return (
    <div className={styles.embed}>
      <section className={styles.hero}>
        <span className={styles.pill}>Edicao fim de ano 2026</span>
        <h2 className={styles.heroTitle}>
          Presentes que valem <span>o clique</span>
        </h2>
        <p className={styles.heroText}>
          Presentes, tecnologia, cozinha e casa com desconto conferido no Mercado Livre. Escolha, clique e compre direto na loja.
        </p>
        <div className={styles.stats}>
          <span className={styles.stat}>
            <b>{lista.length}</b> ofertas
          </span>
          <span className={styles.stat}>
            ate <b>{maior}% off</b>
          </span>
          <span className={styles.stat}>
            <b>{comFrete}</b> com frete gratis
          </span>
        </div>
      </section>

      <div className={styles.filtros}>
        <button
          type="button"
          aria-pressed={ativo === 'todas'}
          onClick={() => setAtivo('todas')}
          className={ativo === 'todas' ? styles.filtroAtivo : styles.filtro}
        >
          Todas <b>{lista.length}</b>
        </button>
        {grupos.map((g) => (
          <button
            key={g.id}
            type="button"
            aria-pressed={ativo === g.id}
            onClick={() => setAtivo(g.id)}
            className={ativo === g.id ? styles.filtroAtivo : styles.filtro}
          >
            {g.nome} <b>{g.itens.length}</b>
          </button>
        ))}
      </div>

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
        <h3 className={styles.headTitle}>{titulo}</h3>
        <span className={styles.headNote}>
          {total} ofertas · atualizado em dez/2026
        </span>
      </div>
      <div className={styles.grid}>
        {grade.map((o) => (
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
