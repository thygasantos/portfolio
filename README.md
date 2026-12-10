# Thyago Santos — Portfólio

Portfólio pessoal de Thyago Santos, com página de ofertas de afiliado do Mercado Livre e blog de guias de compra. Focado em inovação e empreendedorismo.

Site no ar: [thyagosantos.vercel.app](https://thyagosantos.vercel.app)

Edição atual (dez/2026): **600 ofertas** com até **90% off** e **385 com frete grátis**, revisadas por categoria.

## Páginas

- **Início** (`/`) — apresentação pessoal e links principais.
- **Ofertas** (`/ofertas`) — vitrine de ofertas de afiliado do Mercado Livre conferidas por categoria (cozinha, iluminação, casa, tecnologia, beleza, moda, ferramentas), com busca, filtros por categoria e por frete grátis, ordenação por desconto/preço e atalho para compartilhar no WhatsApp. A compra é feita direto no Mercado Livre. Inclui o bloco do cupom da comunidade **OFERTAS35 (+35% OFF)** — válido só nos produtos participantes (mínimo de R$ 1, máximo de R$ 500, enquanto durarem os estoques). Os links são de afiliado: você paga o mesmo preço da loja e o autor recebe uma pequena comissão; preços e disponibilidade podem mudar.
- **Blog** (`/posts`) — guias práticos de compra no estilo "como escolher", cobrindo tecnologia (cabos USB-C, power banks, smartwatch, fones, teclados), cozinha (airfryer, panelas), casa (iluminação solar, aspirador vertical) e compras no Mercado Livre.
- **Links** (`/links`) — página agregadora com os principais links e redes sociais.

## Funcionalidades

- Tema claro/escuro (nextra-theme-blog)
- Catálogo de ofertas em JSON, com preço atual, preço antigo e desconto calculados na página
- Filtros por categoria, busca por termo, ordenação e opção "só frete grátis"
- Feed RSS gerado automaticamente a cada build (`scripts/gen-rss.js`)
- Mensuração com Meta Pixel e TikTok Pixel (PageView nas páginas e evento de clique nas ofertas)

## Stack

| Tecnologia | Uso |
| --- | --- |
| Next.js 12 | Framework do site (rotas em páginas .mdx e posts .md) |
| React 17 | Componentes (ofertas, links etc.) |
| Nextra + nextra-theme-blog | Layout do blog, tema e navegação |
| gray-matter | Leitura do frontmatter dos posts |
| rss | Geração do feed ao fazer build |
| Vercel | Deploy automático a partir da branch `main` |

## Estrutura do projeto

```
pages/
  index.mdx       Página inicial
  ofertas.mdx     Página de ofertas
  links.mdx       Página de links
  posts/          Posts do blog (.md)
  tags/           Páginas por tag
components/       Componentes React (vitrine de ofertas, links etc.)
data/
  ofertas.json    Catálogo de ofertas
lib/              Utilitários (estatísticas das ofertas etc.)
scripts/
  gen-rss.js      Gera o feed RSS no build
```

## Rodando localmente

```bash
git clone https://github.com/thygasantos/portfolio.git
cd portfolio
npm install
npm run dev
```

Acesse http://localhost:3000 no navegador.

Outros comandos:

```bash
npm run build   # gera o RSS e faz o build de produção
npm run start   # serve o build de produção
```

## Publicar um post novo

Crie um arquivo em `pages/posts/` com o nome do slug (ex.: `airfryer-como-escolher.md`) neste formato:

```md
---
title: "Título do post"
date: 2026/12/06
description: "Resumo de uma frase que aparece na listagem do blog."
tag: tecnologia
author: Thyago Santos
---

# Título do post

Texto em markdown...
```

Depois é só commitar na branch `main`: o Vercel publica automaticamente.

## Atualizar as ofertas

Edite `data/ofertas.json`. Cada oferta tem título, preço atual, preço antigo, imagem e link de afiliado do Mercado Livre (com os parâmetros de afiliado). Os contadores da página de ofertas (total, maior desconto e itens com frete grátis) são calculados a partir desse arquivo.

## Contato e redes

- Site: [thyagosantos.vercel.app](https://thyagosantos.vercel.app)
- GitHub: [@thygasantos](https://github.com/thygasantos)
- Twitter/X: [@thyagomsantos](https://twitter.com/thyagomsantos)
- Instagram: [@thyagomsantos](https://instagram.com/thyagomsantos)
- Facebook: [Thyago Santos](https://www.facebook.com/thyagosantos23/)
- TikTok: [@thyagosantosmg](https://www.tiktok.com/@thyagosantosmg)

## Licença

MIT
