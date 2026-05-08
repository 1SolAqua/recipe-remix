import { useState, useEffect } from 'react';
import ApplianceFilter from '../ApplianceFilter';
import RecipeList      from '../RecipeList';

const APPLIANCES = ['microwave', 'kettle', 'toaster', 'hot_plate'];

export default function Home() {
  const [recipes,           setRecipes]           = useState([]);
  const [loading,           setLoading]           = useState(true);
  const [selectedAppliances,setSelectedAppliances] = useState([]);
  const [maxCost,           setMaxCost]           = useState('');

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

  return (
    <div>
      <div className="hero">
        <h1>What can you make right now?</h1>
        <p>Tell us what you've got. We'll tell you what to cook.</p>
      </div>

      <div className="filters">
        <ApplianceFilter
          options={APPLIANCES}
          selected={selectedAppliances}
          onToggle={toggleAppliance}
        />
        <div className="filter-row">
          <label>
            Max cost per serving: $&nbsp;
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
        : <RecipeList recipes={recipes} />
      }
    </div>
  );
}