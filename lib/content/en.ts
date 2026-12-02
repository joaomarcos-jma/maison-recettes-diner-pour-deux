import type { Content } from '@/lib/content/pt-br';

/**
 * O texto da página em inglês, para quem chega pelo anúncio em inglês. Nomes,
 * custos em dólar e avisos são os do "Dinner for Two", escrito para os
 * Estados Unidos (por isso 21 anos, e não 18).
 */
export const en: Content = {
  lang: 'en',
  checkoutUrl: 'https://pay.kiwify.com/Hb9qlak',
  price: '$7',
  ogImage: '/img/og-en.jpg',

  meta: {
    title: 'Dinner for Two: 12 simple recipes for a special night',
    description:
      'An ebook with 12 recipes for two, 4 ready-made menus with a timeline, and a wine pairing guide. Grocery store ingredients and no more than 40 minutes of active work per recipe.',
  },

  cta: {
    withPrice: 'Get the ebook for $7',
    plain: 'Buy now',
  },

  hero: {
    label: 'Recipes for two',
    title: 'Dinner for Two',
    subtitle: '12 simple recipes for a special night',
    promise:
      'A full dinner at home, with an appetizer, a main, a dessert, and the right wine. Grocery store ingredients and no more than 40 minutes of active work per recipe.',
    note: 'PDF · access right after your payment is confirmed',
    coverAlt:
      'Cover of the Dinner for Two ebook: a dark table set for two, with glasses of red wine and a candle',
  },

  problem: {
    label: 'Before you start',
    title: 'Eating out got expensive, and the table has a time limit',
    body: 'A restaurant bill for two adds up, and the table has to be cleared for the next couple. At home the night can last as long as you want, but then the questions start: what to make, where to begin, what goes with what, and how to avoid spending the whole evening at the stove.',
    closing: 'This ebook answers each of those questions.',
  },

  inside: {
    label: 'What’s inside',
    title: '12 recipes for two, explained from start to finish',
    counts: [
      { number: '4', label: 'appetizers' },
      { number: '4', label: 'main courses' },
      { number: '4', label: 'desserts' },
    ],
    eachTitle: 'Each recipe includes',
    each: [
      {
        title: 'A full recipe card',
        text: 'Active time, total time, difficulty, and approximate cost.',
      },
      {
        title: 'Step-by-step with doneness cues',
        text: 'The color, texture, or smell that tells you the step is right.',
      },
      {
        title: 'What you can make ahead',
        text: 'What can be ready early, so you spend less time at the stove during dinner.',
      },
      {
        title: 'The most common mistake',
        text: 'Each recipe tells you where it usually goes wrong and how to avoid it.',
      },
      {
        title: 'In the glass',
        text: 'An everyday wine, a special-occasion wine, and a non-alcoholic option.',
      },
    ],
    extrasTitle: 'Also included',
    extras: [
      '4 ready-made menus with a timeline for the night',
      'A quick wine pairing guide with 5 rules',
      'All 12 recipes on one summary page',
    ],
  },

  recipes: {
    label: 'From the menu',
    title: 'A few of the recipes',
    activeLabel: 'active',
    items: [
      {
        image: '01-bruschetta',
        course: 'Appetizer',
        name: 'Tomato Bruschetta with Garlic Oil',
        active: '15 min',
        difficulty: 'Easy',
        cost: '$4–6',
        alt: 'Tomato bruschetta seen from above on a dark table',
      },
      {
        image: '05-risoto-de-limao',
        course: 'Main course',
        name: 'Lemon and Parmesan Risotto',
        active: '30 min',
        difficulty: 'Medium',
        cost: '$7–11',
        alt: 'Lemon risotto in shallow bowls, seen from above',
      },
      {
        image: '11-torta-rustica-de-maca',
        course: 'Dessert',
        name: 'Rustic Apple Galette',
        active: '30 min',
        difficulty: 'Medium',
        cost: '$2–3',
        alt: 'Rustic apple galette seen from above',
      },
    ],
    moreLabel: 'And more',
    more: [
      'Kabocha Squash Soup with Ginger',
      'White Bean Dip with Rosemary and Toasts',
      'Marinated Mozzarella and Olives',
      'Spaghetti with Bacon, Aged Cheese, and Black Pepper',
      'Linguine with Shrimp, Garlic, and Cherry Tomatoes',
      'White Pizza with Rosemary, Prosciutto, and Arugula',
      'Chocolate Pots with Flaky Sea Salt',
      'Baked Vanilla Custard with Strawberries',
      'Coffee Granita with Whipped Cream',
    ],
    costNote:
      'Estimated costs for two, in US dollars. They vary by store and region.',
  },

  menus: {
    label: 'Menus and guides',
    title: 'Four nights already planned',
    body: 'Each menu pairs an appetizer, a main, a dessert, and a wine, with a timeline for what to do the day before, an hour ahead, and at dinnertime. Together, the four menus use all 12 recipes.',
    wineLabel: 'Wine for the night',
    items: [
      {
        name: 'First Date at Home',
        dishes: ['Tomato bruschetta', 'Linguine with shrimp', 'Chocolate pots'],
        wine: 'Brut sparkling wine',
        note: 'Almost no cooking in front of your date.',
      },
      {
        name: 'Anniversary Dinner',
        dishes: [
          'Marinated mozzarella and olives',
          'Lemon risotto',
          'Rustic apple galette',
        ],
        wine: 'Sauvignon Blanc',
        note: 'You make the risotto together.',
      },
      {
        name: 'Winter Night',
        dishes: [
          'Kabocha squash soup',
          'Spaghetti with bacon',
          'Coffee granita',
        ],
        wine: 'Sangiovese',
        note: 'Hot soup, a rich pasta, and a light, frozen dessert.',
      },
      {
        name: 'Pizza and Wine Friday',
        dishes: [
          'White bean dip',
          'White pizza with prosciutto',
          'Baked vanilla custard',
        ],
        wine: 'Pinot Noir',
        note: 'Everything that takes work is done on Thursday.',
      },
    ],
  },

  audience: {
    title: 'Who it’s for',
    items: [
      {
        title: 'For anyone who wants to surprise someone',
        text: 'Without a reservation or a restaurant bill.',
      },
      {
        title: 'For couples who want to swap takeout',
        text: 'For a different kind of night at home.',
      },
      {
        title: 'For people who don’t cook much',
        text: 'And need a recipe that explains each step and when it’s done.',
      },
    ],
    honest:
      'The recipes are simple and clearly explained. If you’re looking for a cooking course or fine dining, you won’t find it here.',
  },

  delivery: {
    title: 'How you get it',
    steps: [
      {
        title: 'Buy',
        text: 'Payment is handled by Kiwify.',
      },
      {
        title: 'Get an email from Kiwify',
        text: 'It arrives when your payment is approved, with a button to access your product.',
      },
      {
        title: 'Read it anywhere',
        text: 'The ebook stays in your purchased products on Kiwify. It’s an A5 PDF, over 40 pages, that opens on your phone, tablet, or computer.',
      },
    ],
  },

  offer: {
    label: 'Recipes for two',
    title: 'Dinner for Two',
    includes: [
      '12 recipes for two',
      '4 menus with a timeline for the night',
      'Quick wine pairing guide',
      'Summary table of all 12 recipes',
    ],
    priceNote: 'One-time payment · PDF',
  },

  faq: {
    title: 'Frequently asked questions',
    items: [
      {
        q: 'How do I get the ebook?',
        a: 'When your payment is approved, Kiwify sends you an email with a button to access your product. The ebook, a PDF, stays in your purchased products on the platform.',
      },
      {
        q: 'Do I need cooking experience?',
        a: 'No. Seven recipes are easy, four are medium, and one needs attention. Every recipe describes what each step should look like and the most common mistake.',
      },
      {
        q: 'Are the ingredients hard to find?',
        a: 'No, they’re regular grocery store ingredients.',
      },
      {
        q: 'How much does a dinner cost to make?',
        a: 'Each recipe lists an approximate cost for two. Most fall between $2 and $11, and the most expensive is the shrimp linguine. These are estimates and vary by store and region.',
      },
      {
        q: 'I don’t drink alcohol. Is this ebook for me?',
        a: 'Yes. Every recipe has a non-alcoholic drink option.',
      },
      {
        q: 'How many people do the recipes serve?',
        a: 'Two. The apple galette makes four slices, so two are left over.',
      },
      {
        q: 'I have a food allergy or dietary restriction. Does the ebook flag it?',
        a: 'Each recipe lists the main allergens, such as gluten, milk, eggs, and shellfish. Check before you cook.',
      },
      {
        q: 'Can I get a refund?',
        a: 'Yes. The purchase is made through Kiwify, which accepts refund requests up to 7 days after purchase. You can ask through our support email or at reembolso.kiwify.com.br.',
      },
      {
        q: 'Can I read it on my phone?',
        a: 'Yes, the PDF opens on any device.',
      },
    ],
  },

  footer: {
    notices: [
      'Wine is for adults 21 and older. If you drink, don’t drive.',
      'Costs are estimates and vary by store and region.',
      'Illustrative images, created with artificial intelligence.',
    ],
    supportLabel: 'Support',
  },
};
