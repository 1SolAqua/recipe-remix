import RecipeCard from './RecipeCard';

export default function RecipeList({ recipes }) {
  if (recipes.length === 0) {
    return (
      <div className="empty-state">
        <p>
          No recipes match your filters.{' '}
          <a href="/submit">Be the first to add one!</a>
        </p>
      </div>
    );
  }
  return (
    <div className="recipe-grid">
      {recipes.map((r) => <RecipeCard key={r._id} recipe={r} />)}
    </div>
  );
}