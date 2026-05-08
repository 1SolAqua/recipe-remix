import { useState } from 'react';

const APPLIANCES    = ['microwave', 'kettle', 'toaster', 'hot_plate', 'none'];
const emptyIng      = { name: '', quantity: '', avgCost: '' };
const defaultForm   = {
  title: '', description: '', appliances: [],
  ingredients: [{ ...emptyIng }], instructions: [''],
  servings: 1, submittedBy: '', imageUrl: '',
};

export default function Submit() {
  const [form,   setForm]   = useState(defaultForm);
  const [status, setStatus] = useState(null); // null | 'submitting' | 'success' | 'error'

  const update = (field, val) => setForm((f) => ({ ...f, [field]: val }));

  function toggleAppliance(a) {
    update('appliances',
      form.appliances.includes(a)
        ? form.appliances.filter((x) => x !== a)
        : [...form.appliances, a]
    );
  }

  function updateIng(i, field, val) {
    const next = [...form.ingredients];
    next[i] = { ...next[i], [field]: val };
    update('ingredients', next);
  }

  function updateStep(i, val) {
    const next = [...form.instructions];
    next[i] = val;
    update('instructions', next);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('submitting');
    try {
      const payload = {
        ...form,
        servings:     parseInt(form.servings) || 1,
        ingredients:  form.ingredients.map((ing) => ({
          ...ing,
          avgCost: parseFloat(ing.avgCost) || 0,
        })),
        instructions: form.instructions.filter((s) => s.trim()),
      };
      const base = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${base}/api/recipes`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      setForm(defaultForm);
    } catch {
      setStatus('error');
    }
  }

  return (
    <div className="submit-page">
      <h2>Submit Your Struggle Meal 🍜</h2>
      <p>Help a fellow student eat. Share what works.</p>

      {status === 'success' && <div className="alert success">Recipe submitted! 🎉</div>}
      {status === 'error'   && <div className="alert error">Something went wrong. Try again.</div>}

      <form onSubmit={handleSubmit} className="recipe-form">
        <label>Recipe Title *
          <input
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder="e.g. Mug Mac & Cheese"
            required
          />
        </label>

        <label>Description
          <textarea
            value={form.description}
            onChange={(e) => update('description', e.target.value)}
            placeholder="What is it and why does it work?"
          />
        </label>

        <div className="form-section">
          <p>Appliances needed</p>
          <div className="appliance-buttons">
            {APPLIANCES.map((a) => (
              <button
                type="button" key={a}
                className={`appliance-btn ${form.appliances.includes(a) ? 'active' : ''}`}
                onClick={() => toggleAppliance(a)}
              >
                {a.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="form-section">
          <p>Ingredients *</p>
          {form.ingredients.map((ing, i) => (
            <div key={i} className="ingredient-row">
              <input
                placeholder="Name"
                value={ing.name}
                onChange={(e) => updateIng(i, 'name', e.target.value)}
                required
              />
              <input
                placeholder="Qty (e.g. 1 cup)"
                value={ing.quantity}
                onChange={(e) => updateIng(i, 'quantity', e.target.value)}
                required
              />
              <input
                type="number" placeholder="~Cost $" min="0" step="0.01"
                value={ing.avgCost}
                onChange={(e) => updateIng(i, 'avgCost', e.target.value)}
                required
              />
              {form.ingredients.length > 1 && (
                <button
                  type="button" className="remove-btn"
                  onClick={() => update('ingredients', form.ingredients.filter((_, j) => j !== i))}
                >✕</button>
              )}
            </div>
          ))}
          <button type="button" className="add-btn"
            onClick={() => update('ingredients', [...form.ingredients, { ...emptyIng }])}>
            + Add ingredient
          </button>
        </div>

        <div className="form-section">
          <p>Instructions *</p>
          {form.instructions.map((step, i) => (
            <div key={i} className="instruction-row">
              <span className="step-num">{i + 1}.</span>
              <input
                value={step}
                onChange={(e) => updateStep(i, e.target.value)}
                placeholder={`Step ${i + 1}`}
                required={i === 0}
              />
            </div>
          ))}
          <button type="button" className="add-btn"
            onClick={() => update('instructions', [...form.instructions, ''])}>
            + Add step
          </button>
        </div>

        <label>Servings
          <input
            type="number" min="1"
            value={form.servings}
            onChange={(e) => update('servings', e.target.value)}
          />
        </label>

        <label>Your name (optional)
          <input
            value={form.submittedBy}
            onChange={(e) => update('submittedBy', e.target.value)}
            placeholder="Anonymous"
          />
        </label>

        <label>Image URL (optional)
          <input
            value={form.imageUrl}
            onChange={(e) => update('imageUrl', e.target.value)}
            placeholder="https://..."
          />
        </label>

        <button type="submit" className="submit-btn" disabled={status === 'submitting'}>
          {status === 'submitting' ? 'Submitting…' : 'Submit Recipe'}
        </button>
      </form>
    </div>
  );
}