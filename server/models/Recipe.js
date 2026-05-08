const mongoose = require('mongoose');

const ingredientSchema = new mongoose.Schema({
  name:    { type: String, required: true },
  quantity:{ type: String, required: true },
  avgCost: { type: Number, required: true, min: 0 },
});

const recipeSchema = new mongoose.Schema({
  title:       { type: String, required: true },
  description: { type: String, default: '' },
  appliances:  [{ type: String, enum: ['microwave', 'kettle', 'toaster', 'hot_plate', 'none'] }],
  ingredients: [ingredientSchema],
  instructions:[{ type: String }],
  servings:    { type: Number, default: 1, min: 1 },
  imageUrl:    { type: String, default: '' },
  submittedBy: { type: String, default: 'Anonymous' },
  remixTips:   [{ type: String }],
  createdAt:   { type: Date, default: Date.now },
});

// Virtual: total cost / servings
recipeSchema.virtual('costPerServing').get(function () {
  const total = this.ingredients.reduce((sum, i) => sum + i.avgCost, 0);
  return parseFloat((total / this.servings).toFixed(2));
});

recipeSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Recipe', recipeSchema);