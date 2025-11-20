import React, { useState, useEffect } from 'react';
import { ingredientsApi } from '../services/api';

function Ingredients() {
  const [ingredients, setIngredients] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    unit: '',
    costPerUnit: '',
    caloriesPerUnit: '',
    proteinPerUnit: '',
    carbsPerUnit: '',
    fatPerUnit: '',
    fiberPerUnit: '',
    currentStock: '',
    minStock: '',
    supplier: '',
    notes: '',
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadIngredients();
  }, []);

  const loadIngredients = async () => {
    try {
      const response = await ingredientsApi.getAll();
      setIngredients(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading ingredients:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await ingredientsApi.update(editingId, formData);
      } else {
        await ingredientsApi.create(formData);
      }
      loadIngredients();
      resetForm();
    } catch (error) {
      console.error('Error saving ingredient:', error);
      alert('Failed to save ingredient');
    }
  };

  const handleEdit = (ingredient) => {
    setFormData(ingredient);
    setEditingId(ingredient.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this ingredient?')) {
      try {
        await ingredientsApi.delete(id);
        loadIngredients();
      } catch (error) {
        console.error('Error deleting ingredient:', error);
        alert('Failed to delete ingredient');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      unit: '',
      costPerUnit: '',
      caloriesPerUnit: '',
      proteinPerUnit: '',
      carbsPerUnit: '',
      fatPerUnit: '',
      fiberPerUnit: '',
      currentStock: '',
      minStock: '',
      supplier: '',
      notes: '',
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

  if (loading) {
    return <div className="loading">Loading ingredients...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Ingredients</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Ingredient'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Edit Ingredient' : 'New Ingredient'}</h3>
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
                <label>Unit *</label>
                <input
                  type="text"
                  name="unit"
                  value={formData.unit}
                  onChange={handleInputChange}
                  placeholder="g, ml, kg, piece, etc."
                  required
                />
              </div>

              <div className="form-group">
                <label>Cost Per Unit ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="costPerUnit"
                  value={formData.costPerUnit}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Current Stock</label>
                <input
                  type="number"
                  step="0.01"
                  name="currentStock"
                  value={formData.currentStock}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Min Stock</label>
                <input
                  type="number"
                  step="0.01"
                  name="minStock"
                  value={formData.minStock}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Supplier</label>
                <input
                  type="text"
                  name="supplier"
                  value={formData.supplier}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Calories Per Unit</label>
                <input
                  type="number"
                  step="0.01"
                  name="caloriesPerUnit"
                  value={formData.caloriesPerUnit}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Protein (g) Per Unit</label>
                <input
                  type="number"
                  step="0.01"
                  name="proteinPerUnit"
                  value={formData.proteinPerUnit}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Carbs (g) Per Unit</label>
                <input
                  type="number"
                  step="0.01"
                  name="carbsPerUnit"
                  value={formData.carbsPerUnit}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Fat (g) Per Unit</label>
                <input
                  type="number"
                  step="0.01"
                  name="fatPerUnit"
                  value={formData.fatPerUnit}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Fiber (g) Per Unit</label>
                <input
                  type="number"
                  step="0.01"
                  name="fiberPerUnit"
                  value={formData.fiberPerUnit}
                  onChange={handleInputChange}
                />
              </div>
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                rows="3"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update' : 'Create'} Ingredient
              </button>
              <button type="button" className="btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Unit</th>
              <th>Cost/Unit</th>
              <th>Stock</th>
              <th>Macros (P/C/F)</th>
              <th>Calories</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {ingredients.map(ingredient => (
              <tr key={ingredient.id}>
                <td>{ingredient.name}</td>
                <td>{ingredient.unit}</td>
                <td>${parseFloat(ingredient.costPerUnit).toFixed(2)}</td>
                <td>
                  {ingredient.currentStock} / {ingredient.minStock}
                  {ingredient.currentStock <= ingredient.minStock && (
                    <span className="low-stock-badge">Low</span>
                  )}
                </td>
                <td>
                  {ingredient.proteinPerUnit}g /
                  {ingredient.carbsPerUnit}g /
                  {ingredient.fatPerUnit}g
                </td>
                <td>{ingredient.caloriesPerUnit}</td>
                <td className="actions">
                  <button className="btn-edit" onClick={() => handleEdit(ingredient)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(ingredient.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Ingredients;
