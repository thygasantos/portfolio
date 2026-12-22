import ofertas from '../data/ofertas.json'

export const brl = (v) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
    v
  )

export const pct = (preco, antigo) => {
  if (!antigo || antigo <= preco) return null
  return Math.round((1 - preco / antigo) * 100)
}

export const CATEGORIAS = [
  {
    id: 'as mais vendidas',
    nome: 'As mais vendidas',
    teste: /as mais vendidas/i
  },
  {
    id: 'acess\u00f3rios de celular',
    nome: 'Acess\u00f3culos de celular',
    teste: /capa de celular|carregador de celular|fone de celular|deflexa|suporte de celular|pel\u00edcula de celular|caixa de celular|adaptador de celular/i
  },
  {
    id: 'celulares',
    nome: 'Celulares',
    teste: /celular|smartphone|iphone|galaxy|pixel|xiaomi|redmi|motorola|vivo|oppo|asus/i
  },
  {
    id: 'calor',
    nome: 'Calor',
    teste: /aquecedor|calor/i
  },
  {
    id: 'diversos',
    nome: 'Diversos',
    teste: /diversos|varia\u00e7\u00e3o de produtos|produtos diversos/i
  },
  {
    id: 'fones',
    nome: 'Fones',
    teste: /\bfones?\b|headphone|earphone|headset|buds|airpods|earbud/i
  },
  {
    id: 'smartwatch',
    nome: 'Smartwatch',
    teste:
      /smartwatch|rel[oó]gio inteligente|smart watch|watch fit|galaxy watch|apple watch/i
  },
  {
    id: 'som',
    nome: 'Som',
    teste:
      /caixa som|caixa de som|caixinha|alto-falante|boombox|soundbar|microfone|home theater/i
  },
  {
    id: 'cozinha',
    nome: 'Cozinha',
    teste:
      /airfryer|air fryer|fritadeira|panela|caçarola|utens[ií]lios|forno|cafeteira|liquidificador|sanduicheira|churrasqueira|mixer|processador|cozinha/i
  },
  {
    id: 'iluminacao',
    nome: 'Iluminação',
    teste: /lumin|holofote|poste solar|abajur|led/i
  },
  {
    id: 'casa',
    nome: 'Casa',
    teste:
      /aspirador|rob[oô]|cama|len[cç]ol|toalha|organizador|tapete|cortina|colch[aã]o|garrafa|copo|cadeira|banho/i
  },
  {
    id: 'tech',
    nome: 'Tech',
    teste:
      /teclado|mouse|monitor|notebook|tablet|power ?bank|carregador|webcam|ssd|hd externo|cadeira gamer|celular|smartphone/i
  },
  {
    id: 'beleza',
    nome: 'Beleza',
    teste:
      /perfume|edp|eau de parfum|lattafa|col[oô]nia|secador|prancha|alisador|maquiagem|creme|shampoo|barbeador|escova/i
  },
  {
    id: 'moda',
    nome: 'Moda',
    teste:
      /t[eê]nis|mochila|bolsa|[oó]culos|rel[oó]gio|mala|bon[eé]|camiseta|cal[cç]a|vestido/i
  },
  {
    id: 'ferramentas',
    nome: 'Ferramentas',
    teste:
      /furadeira|parafusadeira|chave de fenda|kit ferramentas|serra|esmerilhadeira|catraca|ferramenta/i
  },
  {
    id: 'brinquedos',
    nome: 'Brinquedos',
    teste: /brinquedo|lego|boneca|carrinho|quebra-cabe|educativo/i
  }
]

export const categoriaDe = (titulo) => {
  const achou = CATEGORIAS.find((c) => c.teste.test(titulo))
  return achou ? achou.id : 'outros'
}

export const listaOfertas = ofertas.map((o) => ({
  ...o,
  categoria: o.categoria || categoriaDe(o.titulo)
}))

export const gruposOfertas = CATEGORIAS.map((c) => ({
  id: c.id,
  nome: c.nome,
  itens: listaOfertas.filter((o) => o.categoria === c.id)
})).filter((g) => g.itens.length > 0)

const outros = listaOfertas.filter((o) => o.categoria === 'outros')
if (outros.length) {
  gruposOfertas.push({ id: 'outros', nome: 'Mais', itens: outros })
}

export const comDescontoOfertas = listaOfertas.filter(
  (o) => pct(o.preco, o.precoAntigo) !== null
)

export const statsOfertas = {
  total: listaOfertas.length,
  maior: comDescontoOfertas.reduce(
    (m, o) => Math.max(m, pct(o.preco, o.precoAntigo) || 0),
    0
  ),
  comFrete: listaOfertas.filter((o) => o.frete).length
}
