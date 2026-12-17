# Site da Batel La Patisserie

Site de uma página, em HTML, CSS e JavaScript simples. Não precisa de instalação nem de servidor especial.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A página |
| `css/site.css` | Visual: cores, letras, espaços |
| `js/dados.js` | **Cardápio, preços, horários, WhatsApp e pacotes de coffee break.** É o arquivo que mais vai mudar. |
| `js/site.js` | Comportamento: aberto agora, pedido, formulários |
| `marca/` | Logo em vetor: `logo.svg`, `logo-branco.svg`, `simbolo.svg` |
| `plano.html` | O plano visual aprovado |

## Tarefas comuns

**Mudar um preço:** em `js/dados.js`, troque o número em `preco:`, usando ponto no lugar da vírgula (`14.5` vale R$ 14,50). Use `preco: null` para mostrar "a confirmar".

**Tirar o aviso de preços provisórios:** quando o cardápio estiver atualizado, troque `precosProvisorios: true` por `false` em `js/dados.js`.

**Trocar uma foto provisória:** cada foto é um `<figure class="foto ...">` no `index.html`. Ponha a imagem dentro dele, por exemplo:

```html
<figure class="foto foto-lousa">
  <img src="fotos/paes.webp" alt="Pães e croissants saindo do forno" width="1200" height="1200">
</figure>
```

Depois apague a etiqueta "Foto provisória" e os atributos `role` e `aria-label` do `figure`.

## Ainda pendente

- Cardápio atual com preços. Os preços atuais vêm de fotos antigas.
- Preços do almoço e da vitrine de doces.
- Fotos reais.
- Instagram e informação sobre entrega.
- Prazo de antecedência das encomendas e pedido mínimo, se houver.

## Publicar

Qualquer hospedagem de site estático serve, como Cloudflare Pages, Netlify ou GitHub Pages, todas com plano grátis. Envie a pasta inteira. Um domínio `.com.br` se registra no registro.br.
