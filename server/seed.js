require('dotenv').config();
const mongoose = require('mongoose');
const Recipe   = require('./models/Recipe');

const recipes = [
  {
    title: 'Mug Mac & Cheese',
    description: 'Creamy mac and cheese in a mug. No stove, no problem.',
    appliances: ['microwave'],
    imageUrl: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600&auto=format&fit=crop',
    ingredients: [
      { name: 'elbow macaroni',  quantity: '1/3 cup', avgCost: 0.20 },
      { name: 'water',           quantity: '1/2 cup', avgCost: 0.00 },
      { name: 'milk',            quantity: '3 tbsp',  avgCost: 0.10 },
      { name: 'shredded cheese', quantity: '1/4 cup', avgCost: 0.50 },
      { name: 'butter',          quantity: '1 tsp',   avgCost: 0.10 },
    ],
    instructions: [
      'Add macaroni and water to a large mug.',
      'Microwave on high 2 minutes. Stir.',
      'Microwave 1–2 more minutes until water is almost absorbed.',
      'Stir in milk, cheese, and butter.',
      'Microwave 30 more seconds, stir, and eat.',
    ],
    servings: 1,
    submittedBy: 'DormLife101',
    remixTips: [
      '🌶️ Add a dash of hot sauce for a kick — +$0.05',
      '🥓 Crumble some bacon bits on top — +$0.30',
      '🧅 Mix in garlic powder for extra flavor — +$0.02',
    ],
  },
  {
    title: 'Upgraded Ramen',
    description: 'Turn a $0.25 pack into something you actually want to eat.',
    appliances: ['kettle', 'microwave'],
    imageUrl: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=600&auto=format&fit=crop',
    ingredients: [
      { name: 'instant ramen', quantity: '1 pack',  avgCost: 0.25 },
      { name: 'egg',           quantity: '1',        avgCost: 0.20 },
      { name: 'soy sauce',     quantity: '1 tsp',    avgCost: 0.05 },
      { name: 'hot sauce',     quantity: 'to taste', avgCost: 0.05 },
    ],
    instructions: [
      'Boil water in kettle.',
      'Microwave egg in a cup of water for 6 minutes for soft-boiled.',
      'Cook ramen as directed, using only half the seasoning packet.',
      'Add soy sauce and hot sauce.',
      'Slice egg in half and place on top.',
    ],
    servings: 1,
    submittedBy: 'Broke&Fed',
    remixTips: [
      '🥜 Stir in a spoonful of peanut butter for a Thai vibe — +$0.15',
      '🧀 Melt a slice of cheese on top — +$0.20',
      '🌽 Add frozen corn in the last minute — +$0.10',
    ],
  },
  {
    title: 'PB Oatmeal',
    description: 'Hearty breakfast under $1. Keeps you full until lunch.',
    appliances: ['microwave', 'kettle'],
    imageUrl: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600&auto=format&fit=crop',
    ingredients: [
      { name: 'instant oats',  quantity: '1/2 cup', avgCost: 0.15 },
      { name: 'peanut butter', quantity: '1 tbsp',  avgCost: 0.20 },
      { name: 'banana',        quantity: '1/2',     avgCost: 0.10 },
      { name: 'honey',         quantity: '1 tsp',   avgCost: 0.10 },
    ],
    instructions: [
      'Pour oats in bowl with 1 cup boiling water (kettle) or microwave with water 90 seconds.',
      'Stir in peanut butter and honey.',
      'Slice banana on top.',
    ],
    servings: 1,
    submittedBy: 'MorningRush',
    remixTips: [
      '🍫 Add a few chocolate chips for a treat — +$0.15',
      '🍓 Swap banana for frozen berries — +$0.20',
      '🌰 Sprinkle crushed walnuts for crunch — +$0.25',
    ],
  },
  {
    title: 'Avocado Toast',
    description: 'The classic. Two ingredients, five minutes, zero regrets.',
    appliances: ['toaster'],
    imageUrl: 'https://images.unsplash.com/photo-1588137378633-dea1336ce1e2?w=600&auto=format&fit=crop',
    ingredients: [
      { name: 'bread',       quantity: '2 slices', avgCost: 0.20 },
      { name: 'avocado',     quantity: '1/2',      avgCost: 0.75 },
      { name: 'salt',        quantity: 'pinch',    avgCost: 0.01 },
      { name: 'lemon juice', quantity: '1 tsp',    avgCost: 0.05 },
    ],
    instructions: [
      'Toast bread to your liking.',
      'Mash avocado with lemon juice and salt.',
      'Spread on toast. Add chili flakes if you have them.',
    ],
    servings: 1,
    submittedBy: 'BasicBrunch',
    remixTips: [
      '🍳 Add a fried egg on top for protein — +$0.20',
      '🧀 Sprinkle feta cheese crumbles — +$0.30',
      '🌶️ Add chili flakes and everything bagel seasoning — +$0.05',
    ],
  },
  {
    title: 'Hot Plate Stir Fry Noodles',
    description: 'Drain cup noodles and toss them in a pan with soy sauce. Surprisingly good.',
    appliances: ['hot_plate', 'kettle'],
    imageUrl: 'https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&auto=format&fit=crop',
    ingredients: [
      { name: 'cup noodles',   quantity: '1 cup',   avgCost: 0.50 },
      { name: 'soy sauce',     quantity: '1 tbsp',  avgCost: 0.10 },
      { name: 'frozen peas',   quantity: '1/4 cup', avgCost: 0.20 },
      { name: 'garlic powder', quantity: '1/4 tsp', avgCost: 0.05 },
      { name: 'oil',           quantity: '1 tsp',   avgCost: 0.05 },
    ],
    instructions: [
      'Prepare cup noodles with boiling water for 2 minutes, then drain completely.',
      'Heat oil in pan on hot plate.',
      'Add peas and garlic powder, stir 1 minute.',
      'Add noodles and soy sauce, toss 2 more minutes.',
    ],
    servings: 1,
    submittedBy: 'StirFryKing',
    remixTips: [
      '🥚 Crack an egg in and scramble it through — +$0.20',
      '🌶️ Add sriracha for a spicy kick — +$0.05',
      '🥜 Drizzle peanut butter + soy sauce for a peanut noodle vibe — +$0.20',
    ],
  },
];

mongoose
  .connect(process.env.MONGO_URI)
  .then(async () => {
    await Recipe.deleteMany({});
    await Recipe.insertMany(recipes);
    console.log('✅ Database seeded with 5 recipes!');
    mongoose.disconnect();
  })
  .catch((err) => console.error(err));
