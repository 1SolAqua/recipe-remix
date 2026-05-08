import { useState, useEffect } from 'react';
import ApplianceFilter  from '../ApplianceFilter';
import RecipeList       from '../RecipeList';

const APPLIANCES = ['microwave', 'kettle', 'toaster', 'hot_plate'];

const FRIDGE_ITEMS = [
  { label: '🍜 Ramen',        key: 'ramen' },
  { label: '🥚 Eggs',         key: 'egg' },
  { label: '🍞 Bread',        key: 'bread' },
  { label: '🧀 Cheese',       key: 'cheese' },
  { label: '🥜 Peanut Butter',key: 'peanut butter' },
  { label: '🥑 Avocado',      key: 'avocado' },
  { label: '🌾 Oats',         key: 'oats' },
  { label: '🫙 Soy Sauce',    key: 'soy sauce' },
];

export default function Home() {
  const [recipes,            setRecipes]            = useState([]);
  const [loading,            setLoading]            = useState(true);
  const [selectedAppliances, setSelectedAppliances] = useState([]);
  const [selectedIngredients,setSelectedIngredients]= useState([]);
  const [maxCost,            setMaxCost]            = useState('');

  useEffect(() => { fetchRecipes(); }, [selectedAppliances, maxCost]);

  async function fetchRecipes() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (selectedAppliances.length > 0)
        params.set('appliances', selectedAppliances.join(','));
      if (maxCost) params.set('maxCost', maxCost);

      const base = import.meta.env.VITE_API_URL || '';
      const res  = await fetch(`${base}/api/recipes?${params}`);
      const data = await res.json();
      setRecipes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }

  function toggleAppliance(a) {
    setSelectedAppliances((prev) =>
      prev.includes(a) ? prev.filter((x) => x !== a) : [...prev, a]
    );
  }

  function toggleIngredient(key) {
    setSelectedIngredients((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]
    );
  }

  // Client-side ingredient filter
  const displayedRecipes = selectedIngredients.length === 0
    ? recipes
    : recipes.filter((r) =>
        selectedIngredients.every((ing) =>
          r.ingredients.some((i) => i.name.toLowerCase().includes(ing.toLowerCase()))
        )
      );

  return (
    <div>
      <div className="hero">
        <h1>What can you make right now?</h1>
        <p>Tell us what you've got. We'll tell you what to cook.</p>
      </div>

      <div className="filters">
        {/* Fridge / ingredient filter */}
        <div className="filter-section">
          <p className="filter-label">🧊 What's in your fridge?</p>
          <div className="ingredient-grid">
            {FRIDGE_ITEMS.map(({ label, key }) => (
              <button
                key={key}
                className={`ingredient-btn ${selectedIngredients.includes(key) ? 'active' : ''}`}
                onClick={() => toggleIngredient(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Appliance filter */}
        <div className="filter-section">
          <p className="filter-label">⚡ Appliances I have:</p>
          <ApplianceFilter
            options={APPLIANCES}
            selected={selectedAppliances}
            onToggle={toggleAppliance}
          />
        </div>

        {/* Cost filter */}
        <div className="filter-section filter-row">
          <label>
            💰 Max cost per serving: $&nbsp;
            <input
              type="number"
              min="0"
              step="0.5"
              value={maxCost}
              placeholder="e.g. 2.00"
              onChange={(e) => setMaxCost(e.target.value)}
            />
          </label>
        </div>
      </div>

      {loading
        ? <p className="loading">Finding recipes…</p>
        : <RecipeList recipes={displayedRecipes} hasFilters={selectedIngredients.length > 0 || selectedAppliances.length > 0} />
      }
    </div>
  );
}
