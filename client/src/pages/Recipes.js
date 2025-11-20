import React, { useState, useEffect } from 'react';
import { recipesApi, ingredientsApi } from '../services/api';

function Recipes() {
  const [recipes, setRecipes] = useState([]);
  const [ingredients, setIngredients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    servings: 1,
    prepTime: '',
    instructions: '',
    category: '',
    ingredients: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [recipesRes, ingredientsRes] = await Promise.all([
        recipesApi.getAll(),
        ingredientsApi.getAll(),
      ]);
      setRecipes(recipesRes.data);
      setIngredients(ingredientsRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await recipesApi.update(editingId, formData);
      } else {
        await recipesApi.create(formData);
      }
      loadData();
      resetForm();
    } catch (error) {
      console.error('Error saving recipe:', error);
      alert('Failed to save recipe');
    }
  };

  const handleEdit = (recipe) => {
    setFormData({
      name: recipe.name,
      description: recipe.description || '',
      servings: recipe.servings,
      prepTime: recipe.prepTime || '',
      instructions: recipe.instructions || '',
      category: recipe.category || '',
      ingredients: recipe.recipeIngredients?.map(ri => ({
        ingredientId: ri.ingredientId,
        quantity: ri.quantity,
        notes: ri.notes || '',
      })) || [],
    });
    setEditingId(recipe.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this recipe?')) {
      try {
        await recipesApi.delete(id);
        loadData();
      } catch (error) {
        console.error('Error deleting recipe:', error);
        alert('Failed to delete recipe');
      }
    }
  };

  const handleViewDetails = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      servings: 1,
      prepTime: '',
      instructions: '',
      category: '',
      ingredients: [],
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addIngredientToRecipe = () => {
    setFormData({
      ...formData,
      ingredients: [
        ...formData.ingredients,
        { ingredientId: '', quantity: '', notes: '' },
      ],
    });
  };

  const updateRecipeIngredient = (index, field, value) => {
    const updated = [...formData.ingredients];
    updated[index][field] = value;
    setFormData({ ...formData, ingredients: updated });
  };

  const removeRecipeIngredient = (index) => {
    setFormData({
      ...formData,
      ingredients: formData.ingredients.filter((_, i) => i !== index),
    });
  };

  if (loading) {
    return <div className="loading">Loading recipes...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Recipes</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Recipe'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Edit Recipe' : 'New Recipe'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder="e.g., Coffee, Sandwich, Dessert"
                />
              </div>

              <div className="form-group">
                <label>Servings *</label>
                <input
                  type="number"
                  step="0.1"
                  name="servings"
                  value={formData.servings}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Prep Time (minutes)</label>
                <input
                  type="number"
                  name="prepTime"
                  value={formData.prepTime}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="2"
              />
            </div>

            <div className="form-group">
              <label>Instructions</label>
              <textarea
                name="instructions"
                value={formData.instructions}
                onChange={handleInputChange}
                rows="4"
              />
            </div>

            <div className="form-section">
              <div className="section-header">
                <h4>Ingredients</h4>
                <button type="button" className="btn-secondary" onClick={addIngredientToRecipe}>
                  Add Ingredient
                </button>
              </div>

              {formData.ingredients.map((recipeIng, index) => (
                <div key={index} className="ingredient-row">
                  <select
                    value={recipeIng.ingredientId}
                    onChange={(e) => updateRecipeIngredient(index, 'ingredientId', e.target.value)}
                    required
                  >
                    <option value="">Select ingredient</option>
                    {ingredients.map(ing => (
                      <option key={ing.id} value={ing.id}>
                        {ing.name} ({ing.unit})
                      </option>
                    ))}
                  </select>

                  <input
                    type="number"
                    step="0.01"
                    placeholder="Quantity"
                    value={recipeIng.quantity}
                    onChange={(e) => updateRecipeIngredient(index, 'quantity', e.target.value)}
                    required
                  />

                  <input
                    type="text"
                    placeholder="Notes (optional)"
                    value={recipeIng.notes}
                    onChange={(e) => updateRecipeIngredient(index, 'notes', e.target.value)}
                  />

                  <button
                    type="button"
                    className="btn-delete"
                    onClick={() => removeRecipeIngredient(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update' : 'Create'} Recipe
              </button>
              <button type="button" className="btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="recipes-grid">
        {recipes.map(recipe => (
          <div key={recipe.id} className="recipe-card">
            <div className="recipe-header">
              <h3>{recipe.name}</h3>
              {recipe.category && <span className="category-badge">{recipe.category}</span>}
            </div>

            <p className="recipe-description">{recipe.description}</p>

            <div className="recipe-stats">
              <div className="stat">
                <span className="label">Cost per serving:</span>
                <span className="value">${parseFloat(recipe.costPerServing || 0).toFixed(2)}</span>
              </div>
              <div className="stat">
                <span className="label">Total cost:</span>
                <span className="value">${parseFloat(recipe.totalCost || 0).toFixed(2)}</span>
              </div>
              <div className="stat">
                <span className="label">Servings:</span>
                <span className="value">{recipe.servings}</span>
              </div>
            </div>

            <div className="recipe-macros">
              <h4>Macros per serving</h4>
              <div className="macros-grid">
                <div className="macro">
                  <span className="macro-label">Calories</span>
                  <span className="macro-value">{parseFloat(recipe.caloriesPerServing || 0).toFixed(0)}</span>
                </div>
                <div className="macro">
                  <span className="macro-label">Protein</span>
                  <span className="macro-value">{parseFloat(recipe.proteinPerServing || 0).toFixed(1)}g</span>
                </div>
                <div className="macro">
                  <span className="macro-label">Carbs</span>
                  <span className="macro-value">{parseFloat(recipe.carbsPerServing || 0).toFixed(1)}g</span>
                </div>
                <div className="macro">
                  <span className="macro-label">Fat</span>
                  <span className="macro-value">{parseFloat(recipe.fatPerServing || 0).toFixed(1)}g</span>
                </div>
              </div>
            </div>

            <div className="recipe-actions">
              <button className="btn-secondary" onClick={() => handleViewDetails(recipe)}>
                View Details
              </button>
              <button className="btn-edit" onClick={() => handleEdit(recipe)}>
                Edit
              </button>
              <button className="btn-delete" onClick={() => handleDelete(recipe.id)}>
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedRecipe && (
        <div className="modal-overlay" onClick={() => setSelectedRecipe(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedRecipe.name}</h2>
            <button className="modal-close" onClick={() => setSelectedRecipe(null)}>×</button>

            <div className="recipe-details">
              <p><strong>Category:</strong> {selectedRecipe.category}</p>
              <p><strong>Servings:</strong> {selectedRecipe.servings}</p>
              {selectedRecipe.prepTime && (
                <p><strong>Prep Time:</strong> {selectedRecipe.prepTime} minutes</p>
              )}

              <h3>Ingredients</h3>
              <ul>
                {selectedRecipe.recipeIngredients?.map((ri, idx) => (
                  <li key={idx}>
                    {ri.quantity} {ri.Ingredient?.unit} - {ri.Ingredient?.name}
                    {ri.notes && ` (${ri.notes})`}
                  </li>
                ))}
              </ul>

              {selectedRecipe.instructions && (
                <>
                  <h3>Instructions</h3>
                  <p>{selectedRecipe.instructions}</p>
                </>
              )}

              <h3>Full Nutritional Information</h3>
              <div className="nutrition-table">
                <div className="nutrition-row">
                  <span>Total Cost:</span>
                  <span>${parseFloat(selectedRecipe.totalCost || 0).toFixed(2)}</span>
                </div>
                <div className="nutrition-row">
                  <span>Cost per Serving:</span>
                  <span>${parseFloat(selectedRecipe.costPerServing || 0).toFixed(2)}</span>
                </div>
                <div className="nutrition-row">
                  <span>Calories per Serving:</span>
                  <span>{parseFloat(selectedRecipe.caloriesPerServing || 0).toFixed(0)}</span>
                </div>
                <div className="nutrition-row">
                  <span>Protein per Serving:</span>
                  <span>{parseFloat(selectedRecipe.proteinPerServing || 0).toFixed(1)}g</span>
                </div>
                <div className="nutrition-row">
                  <span>Carbs per Serving:</span>
                  <span>{parseFloat(selectedRecipe.carbsPerServing || 0).toFixed(1)}g</span>
                </div>
                <div className="nutrition-row">
                  <span>Fat per Serving:</span>
                  <span>{parseFloat(selectedRecipe.fatPerServing || 0).toFixed(1)}g</span>
                </div>
                <div className="nutrition-row">
                  <span>Fiber per Serving:</span>
                  <span>{parseFloat(selectedRecipe.fiberPerServing || 0).toFixed(1)}g</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Recipes;
