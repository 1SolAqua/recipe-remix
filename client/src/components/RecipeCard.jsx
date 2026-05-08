import { useState } from 'react';

const ICONS = {
  microwave: '📡', kettle: '🫖', toaster: '🍞', hot_plate: '🔥', none: '🙅',
};

const APPLIANCE_LABELS = {
  microwave: 'Microwave', kettle: 'Kettle', toaster: 'Toaster', hot_plate: 'Hot Plate', none: 'No appliance',
};

function costLabel(cost) {
  if (cost <= 1)   return { text: '$ Budget',   cls: 'cost-green' };
  if (cost <= 2.5) return { text: '$$ Moderate', cls: 'cost-yellow' };
  return              { text: '$$$ Splurge', cls: 'cost-red' };
}

export default function RecipeCard({ recipe }) {
  const [open, setOpen] = useState(false);
  const label = costLabel(recipe.costPerServing);

  return (
    <div className="recipe-card">
      {recipe.imageUrl
        ? <img src={recipe.imageUrl} alt={recipe.title} className="recipe-img" />
        : <div className="recipe-img-placeholder">🍽️</div>
      }

      <div className="card-body">
        {/* Cost badge ribbon */}
        <div className={`cost-ribbon ${label.cls}`}>{label.text}</div>

        <div className="card-header">
          <h3>{recipe.title}</h3>
          <span className="cost-badge">${recipe.costPerServing}/serving</span>
        </div>

        <p className="description">{recipe.description}</p>

        <div className="appliances">
          {recipe.appliances.map((a) => (
            <span key={a} className="appliance-tag" title={APPLIANCE_LABELS[a] ?? a}>
              {ICONS[a] ?? a}
            </span>
          ))}
        </div>

        <button className="toggle-btn" onClick={() => setOpen(!open)}>
          {open ? 'Hide details ▲' : 'Show recipe ▼'}
        </button>

        {open && (
          <div className="recipe-details">
            <h4>Ingredients</h4>
            <ul>
              {recipe.ingredients.map((ing, i) => (
                <li key={i}>
                  {ing.quantity} {ing.name}{' '}
                  <span className="ing-cost">(~${ing.avgCost.toFixed(2)})</span>
                </li>
              ))}
            </ul>

            <h4>Instructions</h4>
            <ol>
              {recipe.instructions.map((step, i) => <li key={i}>{step}</li>)}
            </ol>

            {recipe.remixTips && recipe.remixTips.length > 0 && (
              <div className="remix-section">
                <h4>🎨 Remix It</h4>
                <p className="remix-sub">Level up this recipe for a little extra:</p>
                <ul className="remix-list">
                  {recipe.remixTips.map((tip, i) => <li key={i}>{tip}</li>)}
                </ul>
              </div>
            )}

            <p className="submitted-by">Submitted by: <em>{recipe.submittedBy}</em></p>
          </div>
        )}
      </div>
    </div>
  );
}