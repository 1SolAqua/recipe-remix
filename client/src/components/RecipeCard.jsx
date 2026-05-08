import { useState } from 'react';

const ICONS = {
  microwave: '📡', kettle: '🫖', toaster: '🍞', hot_plate: '🔥', none: '🙅',
};

export default function RecipeCard({ recipe }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="recipe-card">
      {recipe.imageUrl && (
        <img src={recipe.imageUrl} alt={recipe.title} className="recipe-img" />
      )}
      <div className="card-body">
        <div className="card-header">
          <h3>{recipe.title}</h3>
          <span className="cost-badge">${recipe.costPerServing}/serving</span>
        </div>
        <p className="description">{recipe.description}</p>
        <div className="appliances">
          {recipe.appliances.map((a) => (
            <span key={a} className="appliance-tag" title={a}>{ICONS[a] ?? a}</span>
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
            <p className="submitted-by">Submitted by: <em>{recipe.submittedBy}</em></p>
          </div>
        )}
      </div>
    </div>
  );
}