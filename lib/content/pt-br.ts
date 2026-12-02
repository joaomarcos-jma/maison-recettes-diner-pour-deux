/**
 * Todo o texto da página em português. Os dados de receitas e menus vêm do
 * próprio ebook; nada aqui é inventado (sem depoimento, selo ou urgência).
 */
export const ptBR = {
  lang: 'pt-BR',
  checkoutUrl: 'https://pay.kiwify.com.br/4jUJy04',
  price: 'R$ 29,90',
  ogImage: '/img/og-pt.jpg',

  meta: {
    title: 'Jantar a Dois: 12 receitas simples para uma noite especial',
    description:
      'Ebook com 12 receitas para duas pessoas, 4 menus prontos com cronograma e guia de harmonização. Ingredientes de supermercado e no máximo 40 minutos de preparo ativo.',
  },

  cta: {
    withPrice: 'Quero o ebook por R$ 29,90',
    plain: 'Comprar agora',
  },

  hero: {
    label: 'Receitas para dois',
    title: 'Jantar a Dois',
    subtitle: '12 receitas simples para uma noite especial',
    promise:
      'Um jantar completo em casa, com entrada, prato principal, sobremesa e o vinho certo. Ingredientes de supermercado e no máximo 40 minutos de trabalho ativo por receita.',
    note: 'PDF · acesso logo após a confirmação do pagamento',
    coverAlt:
      'Capa do ebook Jantar a Dois: mesa escura posta para dois, com taças de vinho tinto e uma vela',
  },

  problem: {
    label: 'Antes de começar',
    title: 'Jantar fora ficou caro. E tem hora para acabar.',
    body: 'A conta de um restaurante para dois pesa, e a mesa precisa ser liberada para o próximo casal. Em casa a noite pode durar o quanto vocês quiserem, mas aí aparecem as dúvidas: o que fazer, por onde começar, o que combina com o quê, e como não passar a noite inteira no fogão.',
    closing: 'Este ebook responde a essas perguntas, uma receita por vez.',
  },

  inside: {
    label: 'O que tem aqui',
    title: '12 receitas para duas pessoas, explicadas do começo ao fim',
    counts: [
      { number: '4', label: 'entradas' },
      { number: '4', label: 'pratos principais' },
      { number: '4', label: 'sobremesas' },
    ],
    eachTitle: 'Cada receita traz',
    each: [
      {
        title: 'Ficha completa',
        text: 'Tempo de preparo, tempo total, dificuldade e custo aproximado.',
      },
      {
        title: 'Passo a passo com o sinal do ponto',
        text: 'A cor, a textura ou o cheiro que mostram que a etapa está certa.',
      },
      {
        title: 'O que dá para adiantar',
        text: 'Para ficar menos no fogão e mais à mesa.',
      },
      {
        title: 'O erro mais comum',
        text: 'E como evitar.',
      },
      {
        title: 'Na taça',
        text: 'Um vinho para o dia a dia, um para ocasião especial e uma opção sem álcool.',
      },
    ],
    extrasTitle: 'E ainda',
    extras: [
      '4 menus prontos com cronograma da noite',
      'Guia rápido de harmonização, com 5 regras',
      'Tabela-resumo das 12 receitas em uma página',
    ],
  },

  recipes: {
    label: 'Do cardápio',
    title: 'Algumas das receitas',
    activeLabel: 'de preparo ativo',
    items: [
      {
        image: '01-bruschetta',
        course: 'Entrada',
        name: 'Bruschetta de tomate com azeite de alho',
        active: '15 min',
        difficulty: 'Fácil',
        cost: 'R$ 15 a 25',
        alt: 'Bruschettas de tomate vistas de cima em mesa escura',
      },
      {
        image: '02-creme-de-abobora',
        course: 'Entrada',
        name: 'Creme de abóbora com gengibre',
        active: '15 min',
        difficulty: 'Fácil',
        cost: 'R$ 12 a 20',
        alt: 'Creme de abóbora servido em tigela, visto de cima',
      },
      {
        image: '05-risoto-de-limao',
        course: 'Prato principal',
        name: 'Risoto de limão-siciliano e parmesão',
        active: '30 min',
        difficulty: 'Média',
        cost: 'R$ 30 a 45',
        alt: 'Risoto de limão-siciliano em prato fundo, visto de cima',
      },
      {
        image: '07-linguine-com-camarao',
        course: 'Prato principal',
        name: 'Linguine com camarão, alho e tomate-cereja',
        active: '25 min',
        difficulty: 'Média',
        cost: 'R$ 50 a 80',
        alt: 'Linguine com camarão e tomate-cereja, visto de cima',
      },
      {
        image: '09-potinhos-de-chocolate',
        course: 'Sobremesa',
        name: 'Potinhos de chocolate com flor de sal',
        active: '10 min',
        difficulty: 'Fácil',
        cost: 'R$ 15 a 25',
        alt: 'Dois potinhos de chocolate com flor de sal, vistos de cima',
      },
      {
        image: '11-torta-rustica-de-maca',
        course: 'Sobremesa',
        name: 'Torta rústica de maçã',
        active: '30 min',
        difficulty: 'Média',
        cost: 'R$ 12 a 18',
        alt: 'Torta rústica de maçã vista de cima',
      },
    ],
    moreLabel: 'E mais',
    more: [
      'Pasta de feijão-branco com alecrim e torradas',
      'Mozarela e azeitonas marinadas',
      'Espaguete com bacon, queijo curado e pimenta-do-reino',
      'Pizza branca de alecrim com presunto cru e rúcula',
      'Creme assado de baunilha com morangos',
      'Granita de café com chantili',
    ],
    costNote: 'Custos estimados para duas pessoas; variam por cidade e época.',
  },

  menus: {
    label: 'Menus e guias',
    title: 'Quatro noites já planejadas',
    body: 'Cada menu combina entrada, principal, sobremesa e vinho, com um cronograma que diz o que fazer na véspera, uma hora antes e na hora. Juntos, os quatro usam as 12 receitas.',
    wineLabel: 'Vinho da noite',
    items: [
      {
        name: 'Primeiro encontro em casa',
        dishes: [
          'Bruschetta de tomate',
          'Linguine com camarão',
          'Potinhos de chocolate',
        ],
        wine: 'Espumante brut',
        note: 'Quase nada de fogão na frente da visita.',
      },
      {
        name: 'Aniversário de namoro',
        dishes: [
          'Mozarela e azeitonas marinadas',
          'Risoto de limão-siciliano',
          'Torta rústica de maçã',
        ],
        wine: 'Sauvignon Blanc',
        note: 'O risoto vocês fazem juntos.',
      },
      {
        name: 'Noite de inverno',
        dishes: ['Creme de abóbora', 'Espaguete com bacon', 'Granita de café'],
        wine: 'Sangiovese',
        note: 'Sopa quente, massa forte e uma sobremesa gelada e leve.',
      },
      {
        name: 'Sexta de pizza e vinho',
        dishes: [
          'Pasta de feijão-branco',
          'Pizza branca com presunto cru',
          'Creme assado de baunilha',
        ],
        wine: 'Pinot Noir',
        note: 'O que dá trabalho fica pronto na quinta-feira.',
      },
    ],
  },

  audience: {
    title: 'Para quem é',
    items: [
      {
        title: 'Para quem quer surpreender alguém',
        text: 'Sem depender de reserva nem de conta de restaurante.',
      },
      {
        title: 'Para casais que querem trocar o delivery',
        text: 'Por uma noite diferente em casa.',
      },
      {
        title: 'Para quem cozinha pouco',
        text: 'E precisa de receita bem explicada, com o ponto certo de cada etapa.',
      },
    ],
    honest:
      'Não é um curso de culinária nem um livro de alta gastronomia. São receitas simples, bem explicadas.',
  },

  delivery: {
    title: 'Como você recebe',
    steps: [
      {
        title: 'Compra',
        text: 'Pela Kiwify, em ambiente seguro.',
      },
      {
        title: 'Recebe o acesso por e-mail',
        text: 'Assim que o pagamento é confirmado.',
      },
      {
        title: 'Lê onde quiser',
        text: 'PDF em formato A5, com mais de 40 páginas, que abre no celular, no tablet e no computador. Também dá para imprimir.',
      },
    ],
  },

  offer: {
    label: 'Receitas para dois',
    title: 'Jantar a Dois',
    includes: [
      '12 receitas para duas pessoas',
      '4 menus com cronograma da noite',
      'Guia rápido de harmonização',
      'Tabela-resumo das 12 receitas',
    ],
    priceNote: 'Pagamento único · PDF',
  },

  faq: {
    title: 'Perguntas frequentes',
    items: [
      {
        q: 'Como recebo o ebook?',
        a: 'Por e-mail, logo após a confirmação do pagamento. O arquivo é um PDF.',
      },
      {
        q: 'Preciso de experiência na cozinha?',
        a: 'Não. Sete receitas são fáceis, quatro são de dificuldade média e uma exige atenção. Todas descrevem o ponto certo de cada etapa e o erro mais comum.',
      },
      {
        q: 'Os ingredientes são difíceis de achar?',
        a: 'Não, são ingredientes de supermercado.',
      },
      {
        q: 'Quanto custa fazer um jantar?',
        a: 'Cada receita traz um custo aproximado para duas pessoas. A maioria fica entre R$ 12 e R$ 45; a mais cara é o linguine com camarão. São estimativas e variam por cidade e época.',
      },
      {
        q: 'Não bebo álcool. O ebook serve para mim?',
        a: 'Sim. Toda receita tem uma opção de bebida sem álcool.',
      },
      {
        q: 'As receitas servem quantas pessoas?',
        a: 'Duas. A torta de maçã rende quatro fatias, então sobram duas.',
      },
      {
        q: 'Tenho alergia ou restrição alimentar. E agora?',
        a: 'Cada receita lista os alergênicos principais, como glúten, leite, ovos e crustáceos. Confira antes de cozinhar.',
      },
      {
        q: 'Posso ler no celular?',
        a: 'Sim, o PDF abre em qualquer aparelho.',
      },
    ],
  },

  footer: {
    notices: [
      'Bebida alcoólica é para maiores de 18 anos. Se beber, não dirija.',
      'Os custos são estimativas e variam por cidade e época.',
      'As imagens são ilustrativas e foram geradas por inteligência artificial; o prato pronto pode ter aparência diferente.',
    ],
    supportLabel: 'Suporte',
  },
};

export type Content = typeof ptBR;
