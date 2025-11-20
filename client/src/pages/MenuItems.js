import React, { useState, useEffect } from 'react';
import { menuItemsApi, recipesApi } from '../services/api';

function MenuItems() {
  const [menuItems, setMenuItems] = useState([]);
  const [recipes, setRecipes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    recipeId: '',
    salePrice: '',
    costPrice: '',
    taxRate: '',
    isAvailable: true,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [menuRes, recipesRes] = await Promise.all([
        menuItemsApi.getAll(),
        recipesApi.getAll(),
      ]);
      setMenuItems(menuRes.data);
      setRecipes(recipesRes.data);
      setLoading(false);
    } catch (error) {
      console.error('Error loading data:', error);
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const submitData = {
        ...formData,
        recipeId: formData.recipeId || null,
      };

      if (editingId) {
        await menuItemsApi.update(editingId, submitData);
      } else {
        await menuItemsApi.create(submitData);
      }
      loadData();
      resetForm();
    } catch (error) {
      console.error('Error saving menu item:', error);
      alert('Failed to save menu item');
    }
  };

  const handleEdit = (item) => {
    setFormData({
      name: item.name,
      description: item.description || '',
      category: item.category || '',
      recipeId: item.recipeId || '',
      salePrice: item.salePrice,
      costPrice: item.costPrice,
      taxRate: item.taxRate,
      isAvailable: item.isAvailable,
    });
    setEditingId(item.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this menu item?')) {
      try {
        await menuItemsApi.delete(id);
        loadData();
      } catch (error) {
        console.error('Error deleting menu item:', error);
        alert('Failed to delete menu item');
      }
    }
  };

  const handleSyncWithRecipe = async (id) => {
    try {
      await menuItemsApi.syncWithRecipe(id);
      loadData();
      alert('Menu item synced with recipe successfully!');
    } catch (error) {
      console.error('Error syncing with recipe:', error);
      alert('Failed to sync with recipe');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      category: '',
      recipeId: '',
      salePrice: '',
      costPrice: '',
      taxRate: '',
      isAvailable: true,
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleInputChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({
      ...formData,
      [e.target.name]: value,
    });
  };

  const handleRecipeChange = (e) => {
    const recipeId = e.target.value;
    setFormData({ ...formData, recipeId });

    if (recipeId) {
      const recipe = recipes.find(r => r.id === parseInt(recipeId));
      if (recipe) {
        setFormData(prev => ({
          ...prev,
          recipeId,
          costPrice: recipe.costPerServing,
        }));
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading menu items...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Menu Items</h2>
        <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'Cancel' : 'Add Menu Item'}
        </button>
      </div>

      {showForm && (
        <div className="form-container">
          <h3>{editingId ? 'Edit Menu Item' : 'New Menu Item'}</h3>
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
                  placeholder="Coffee, Tea, Food, etc."
                />
              </div>

              <div className="form-group">
                <label>Linked Recipe (Optional)</label>
                <select
                  name="recipeId"
                  value={formData.recipeId}
                  onChange={handleRecipeChange}
                >
                  <option value="">No Recipe</option>
                  {recipes.map(recipe => (
                    <option key={recipe.id} value={recipe.id}>
                      {recipe.name} (${parseFloat(recipe.costPerServing).toFixed(2)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Sale Price ($) *</label>
                <input
                  type="number"
                  step="0.01"
                  name="salePrice"
                  value={formData.salePrice}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Cost Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  name="costPrice"
                  value={formData.costPrice}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label>Tax Rate (%)</label>
                <input
                  type="number"
                  step="0.01"
                  name="taxRate"
                  value={formData.taxRate}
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
                rows="3"
              />
            </div>

            <div className="form-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="isAvailable"
                  checked={formData.isAvailable}
                  onChange={handleInputChange}
                />
                Available for sale
              </label>
            </div>

            <div className="form-actions">
              <button type="submit" className="btn-primary">
                {editingId ? 'Update' : 'Create'} Menu Item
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
              <th>Category</th>
              <th>Recipe</th>
              <th>Sale Price</th>
              <th>Cost Price</th>
              <th>Profit Margin</th>
              <th>Available</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {menuItems.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.recipe?.name || '-'}</td>
                <td>${parseFloat(item.salePrice).toFixed(2)}</td>
                <td>${parseFloat(item.costPrice || 0).toFixed(2)}</td>
                <td>
                  {item.profitMargin > 0 ? (
                    <span className="profit-margin">{parseFloat(item.profitMargin).toFixed(1)}%</span>
                  ) : (
                    '-'
                  )}
                </td>
                <td>
                  <span className={`availability-badge ${item.isAvailable ? 'available' : 'unavailable'}`}>
                    {item.isAvailable ? 'Yes' : 'No'}
                  </span>
                </td>
                <td className="actions">
                  {item.recipeId && (
                    <button
                      className="btn-sync"
                      onClick={() => handleSyncWithRecipe(item.id)}
                      title="Sync with recipe"
                    >
                      Sync
                    </button>
                  )}
                  <button className="btn-edit" onClick={() => handleEdit(item)}>
                    Edit
                  </button>
                  <button className="btn-delete" onClick={() => handleDelete(item.id)}>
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

export default MenuItems;
