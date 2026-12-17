// Dados da padaria. Edite aqui: o site inteiro lê deste arquivo.
// Preços tirados das fotos antigas do cardápio (3 a 7 anos): PROVISÓRIOS até a padaria enviar o cardápio atual.
// preco: null mostra "a confirmar".

window.BATEL = {
  whatsapp: "554130244915",
  telefone: "(41) 3024-4915",
  telefoneLigar: "(41) 3095-6821",
  endereco: "Av. Sete de Setembro, 4194, Batel, Curitiba, PR",
  mapa: "https://www.google.com/maps/search/?api=1&query=Batel+La+Patisserie+Av.+Sete+de+Setembro+4194+Curitiba",
  precosProvisorios: true,

  // 0 = domingo ... 6 = sábado; null = fechado
  horarios: {
    0: null,
    1: ["06:30", "20:30"],
    2: ["06:30", "20:30"],
    3: ["06:30", "20:30"],
    4: ["06:30", "20:30"],
    5: ["06:30", "20:30"],
    6: ["06:30", "19:30"],
  },

  cardapio: [
    {
      id: "cafe-da-manha",
      nome: "Café da manhã",
      grupos: [
        {
          nome: "Da chapa",
          itens: [
            { nome: "Pão com manteiga na chapa", preco: 5.9 },
            { nome: "Misto quente", preco: 9.9 },
            { nome: "Misto quente light", preco: 13.2 },
            { nome: "Misto quente com ovo", preco: 12.5 },
            { nome: "Misto quente no pão integral", preco: 12.5 },
            { nome: "Misto quente no pão de queijo", preco: 14.5 },
            { nome: "Queijo quente", preco: 9.35 },
            { nome: "Bauru no pão francês", preco: 12.9 },
          ],
        },
        {
          nome: "Frios no pão",
          itens: [
            { nome: "Misto frio", preco: 8.9 },
            { nome: "Pão com mortadela", preco: 9.9 },
            { nome: "Pão com salame italiano", preco: 13.9 },
          ],
        },
        {
          nome: "Ovos",
          itens: [
            { nome: "Omelete tradicional", preco: 19.9 },
            { nome: "Omelete light", preco: 24.9 },
            { nome: "Omelete La Patisserie", preco: 22.9 },
            { nome: "Ovos mexidos", preco: 14.9 },
          ],
        },
      ],
    },
    {
      id: "cafes",
      nome: "Cafés",
      grupos: [
        {
          nome: "Tradicionais",
          itens: [
            { nome: "Café tradicional pequeno", preco: 4.95 },
            { nome: "Café tradicional médio", preco: 6.95 },
            { nome: "Expresso pequeno", preco: 6.25 },
            { nome: "Expresso médio", preco: 8.25 },
            { nome: "Expresso com chantilly", preco: 10.9 },
          ],
        },
        {
          nome: "Especiais",
          itens: [
            { nome: "Café machiato", preco: 9.9 },
            { nome: "Café bombom", preco: 11.45 },
            { nome: "Café mocha", preco: 11.75 },
          ],
        },
        {
          nome: "Chocolates",
          itens: [
            { nome: "Chocolate quente", preco: 9.9 },
            { nome: "Chocolate gelado", preco: 9.9 },
            { nome: "Chocolate quente cremoso", preco: 10.9 },
          ],
        },
      ],
    },
    {
      id: "lanches",
      nome: "Lanches",
      grupos: [
        {
          nome: "Salgados",
          itens: [
            { nome: "Coxinha", preco: 8.9 },
            { nome: "Coxinha com catupiry", preco: 9.35 },
          ],
        },
        {
          nome: "Sanduíches",
          itens: [
            { nome: "X-salada", preco: 18.9 },
            { nome: "X-tudo", preco: 29.9 },
            { nome: "X-frango", preco: 21.9 },
            { nome: "X-egg", preco: 19.9 },
            { nome: "X-calabresa", preco: 21.9 },
            { nome: "X-burguer", preco: 16.9 },
            { nome: "X-bacon", preco: 21.9 },
          ],
        },
        {
          nome: "Sanduíches gourmet",
          nota: "Todos acompanham batatas fritas.",
          itens: [
            { nome: "Frango gourmet", preco: 27.9 },
            { nome: "Egg gourmet", preco: 26.9 },
            { nome: "Calabresa gourmet", preco: 24.9 },
            { nome: "Burguer gourmet", preco: 23.9 },
            { nome: "Bacon gourmet", preco: 24.9 },
            { nome: "Porção de fritas (100 g)", preco: 10.45 },
          ],
        },
      ],
    },
    {
      id: "almoco",
      nome: "Almoço",
      grupos: [
        {
          nome: "Pratos",
          itens: [
            { nome: "Executivo", desc: "Contra-filé, arroz, feijão, farofa, batata frita e salada", preco: null },
            { nome: "Americano de frango", desc: "Frango, presunto, queijo, ovo, bacon, batata frita, arroz e salada", preco: null },
            { nome: "Americano de picanha", desc: "Picanha, presunto, queijo, ovo, bacon, batata frita, arroz e salada", preco: null },
            { nome: "Strogonoff com suco", desc: "Strogonoff de carne, arroz, batata palha e salada", preco: null },
          ],
        },
        {
          nome: "Massas",
          itens: [
            { nome: "Lasanha", desc: "Molho branco ou bolonhesa", preco: null },
            { nome: "Penne ou spaghetti", desc: "Molho branco, bolonhesa ou pomodoro", preco: null },
            { nome: "Nhoque", desc: "Molho branco ou bolonhesa", preco: null },
          ],
        },
      ],
    },
    {
      id: "doces",
      nome: "Doces",
      grupos: [
        {
          nome: "Da vitrine",
          itens: [
            { nome: "Croissant", preco: null },
            { nome: "Pain au chocolat", preco: null },
            { nome: "Éclair", preco: null },
            { nome: "Millefeuille", preco: null },
            { nome: "Tarte au chocolat", preco: null },
            { nome: "Tarte au citron", preco: null },
            { nome: "Petit gâteau", preco: null },
            { nome: "Madeleines", preco: null },
            { nome: "Brownie", preco: null },
          ],
        },
      ],
    },
  ],

  // Cardápio de festa (PDF oficial "Cardápio de Salgadinhos").
  // cento: preço de 100 unidades; unidade: preço avulso; passo: quanto o "+" soma.
  festa: [
    {
      nome: "Salgadinhos fritos",
      itens: [
        { nome: "Salgadinhos fritos", sabores: "Coxinha, risóles, kibe, bolinha de queijo, croquete de vina, risóles de presunto e queijo, risóles de palmito", cento: 150, unidade: 1.65, passo: 25 },
        { nome: "Mini pastel frito", sabores: "Carne, pizza, queijo, palmito", cento: 175, unidade: 2.2, passo: 25 },
      ],
    },
    {
      nome: "Assados e folheados",
      itens: [
        { nome: "Mini assado tradicional", sabores: "Bauru de frios ou peito de peru, bauru de frango, mini hamburguinho, esfiha de carne ou frango, calzone de calabresa ou ricota, doguinho, mini pãozinho de batata com requeijão", cento: 180, unidade: 2.2, passo: 25 },
        { nome: "Mini folheado tradicional", sabores: "Calabresa, frango, carne, palmito, frios, peito de peru com abacaxi, alho-poró, azeitona com cheddar", cento: 210, unidade: 2.8, passo: 25 },
        { nome: "Mini folheado especial", sabores: "Tomate seco com ricota", cento: 220, unidade: 2.9, passo: 25 },
        { nome: "Mini pastel assado", sabores: "Calabresa, carne, palmito, queijo, frango, peito de peru, queijo e presunto, carne com queijo", cento: 190, unidade: 2.2, passo: 25 },
        { nome: "Pastel assado integral", sabores: "Brócolis com ricota, ricota com tomate seco, frango, peito de peru com ricota", cento: 200, unidade: 2.3, passo: 25 },
      ],
    },
    {
      nome: "Salgadinhos especiais",
      itens: [
        { nome: "Mini esfiha aberta", sabores: "Carne, frango, queijo", cento: 215, unidade: 2.6, passo: 25 },
        { nome: "Mini quiche", sabores: "Queijo com bacon, alho-poró, brócolis, peito de peru, tomate seco", cento: 195, unidade: 2.2, passo: 25 },
        { nome: "Mini empada", sabores: "Frango ou palmito", cento: 195, unidade: 2.2, passo: 25 },
        { nome: "Mini pizza", sabores: "Frango, calabresa, quatro queijos, bacon, brócolis com queijo, tomate seco, portuguesa", cento: 205, unidade: 2.2, passo: 25 },
        { nome: "Pão de queijo mineirinho", unidade: 1.75, passo: 25 },
        { nome: "Mini chipa", unidade: 2.1, passo: 25 },
      ],
    },
    {
      nome: "Sanduíches",
      itens: [
        { nome: "Mini sanduíches", sabores: "Pão de hambúrguer com gergelim e maionese. Peito de peru, salame, presunto, ou tomate seco com rúcula", cento: 420, unidade: 4.5, passo: 25 },
        { nome: "Sanduíche de metro de presunto", sabores: "Presunto, mussarela, alface e tomate", metro: 125, passo: 1 },
        { nome: "Sanduíche de metro de peito de peru", sabores: "Peito de peru, queijo branco, alface e tomate", metro: 145, passo: 1 },
        { nome: "Sanduíche de metro de salpicão", sabores: "Salpicão, queijo prato, alface americana e picles", metro: 160, passo: 1 },
        { nome: "Sanduíche de metro canadense", sabores: "Lombo canadense, queijo gouda, alface e tomate", metro: 165, passo: 1 },
        { nome: "Sanduíche de metro italiano", sabores: "Salame, tomate seco, rúcula e mussarela", metro: 170, passo: 1 },
        { nome: "Sanduíche de metro de presunto parma", sabores: "Presunto parma, provolone, tomate e alface americana", metro: 220, passo: 1 },
      ],
      nota: "Sanduíches de metro: baguete francesa tradicional, francesa com gergelim ou integral. Dá para trocar a maionese por molho especial.",
    },
    {
      nome: "Tábua de frios",
      itens: [
        { nome: "Tábua de frios (1 kg, 30 cm)", sabores: "Seleção de queijos, embutidos, pães, azeitonas e frutas. Consulte os queijos disponíveis.", peca: 235, passo: 1 },
      ],
    },
  ],

  coffeeBreak: [
    { id: "tradicional", nome: "Tradicional", preco: 30.9 },
    { id: "gold", nome: "Gold", preco: 39.9 },
    { id: "especial", nome: "Especial", preco: 49.99 },
  ],
};
