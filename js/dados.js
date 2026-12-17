// Dados da padaria. Edite aqui: o site inteiro lê deste arquivo.
// Preços tirados das fotos antigas do cardápio (3 a 7 anos): PROVISÓRIOS até a padaria enviar o cardápio atual.
// preco: null mostra "a confirmar".

window.BATEL = {
  whatsapp: "554130244915",
  telefone: "(41) 3024-4915",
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

  coffeeBreak: [
    { id: "tradicional", nome: "Tradicional", preco: 30.9 },
    { id: "gold", nome: "Gold", preco: 39.9 },
    { id: "especial", nome: "Especial", preco: 49.99 },
  ],
};
