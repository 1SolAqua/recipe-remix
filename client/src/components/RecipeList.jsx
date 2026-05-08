import RecipeCard from './RecipeCard';

export default function RecipeList({ recipes, hasFilters }) {
  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-emoji">😬</p>
        <p className="empty-title">Oof, the pantry's empty!</p>
        <p className="empty-sub">
          {hasFilters
            ? 'No recipes match those filters. Try unchecking a few things!'
            : 'No recipes yet — be the first!'}
        </p>
        <a href="/submit" className="empty-cta">Submit a Recipe →</a>
      </div>
    );
  }
  return (
    <div className="recipe-grid">
      {recipes.map((r) => <RecipeCard key={r._id} recipe={r} />)}
    </div>
  );
}