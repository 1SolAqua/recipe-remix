const swaps = [
  {
    missing: 'Eggs',
    alts: ['Applesauce (¼ cup)', 'Mashed banana (½)', 'Flax egg (1 tbsp ground flax + 3 tbsp water)'],
    tip: 'For baking only — won\'t work for scrambled eggs.',
  },
  {
    missing: 'Butter',
    alts: ['Olive oil (same amount)', 'Coconut oil', 'Mashed avocado (for baking)'],
    tip: 'Oil works for most savory dishes.',
  },
  {
    missing: 'Milk',
    alts: ['Water + 1 tsp butter', 'Any plant milk', 'Evaporated milk (diluted)'],
    tip: 'For savory dishes, water is usually fine.',
  },
  {
    missing: 'Soy Sauce',
    alts: ['Worcestershire + water (1:1)', 'Salt + a dash of vinegar', 'Coconut aminos'],
    tip: 'Worcestershire is the closest flavor match.',
  },
  {
    missing: 'Lemon Juice',
    alts: ['White vinegar (half the amount)', 'Lime juice', 'Orange juice (less acidic)'],
    tip: 'White vinegar for savory, orange juice for sweet.',
  },
  {
    missing: 'Fresh Garlic',
    alts: ['Garlic powder (¼ tsp per clove)', 'Garlic salt (reduce other salt)', 'Onion powder'],
    tip: 'Garlic powder is the best quick sub.',
  },
  {
    missing: 'Sugar',
    alts: ['Honey (¾ the amount)', 'Maple syrup', 'Agave nectar'],
    tip: 'Liquid sweeteners make baked goods more moist.',
  },
  {
    missing: 'Bread',
    alts: ['Tortilla', 'Rice cakes', 'Crackers'],
    tip: 'Tortillas microwave great for quick quesadillas.',
  },
];

export default function QuickSwaps() {
  return (
    <div className="quick-swaps">
      <h2>Quick Swap Guide 🔄</h2>
      <p>Out of something? Here's what you can use instead.</p>
      <div className="swaps-grid">
        {swaps.map((s) => (
          <div key={s.missing} className="swap-card">
            <h3>Out of <span className="missing-item">{s.missing}?</span></h3>
            <ul>
              {s.alts.map((a) => <li key={a}>{a}</li>)}
            </ul>
            <p className="swap-tip">💡 {s.tip}</p>
          </div>
        ))}
      </div>
    </div>
  );
}