import React, { useEffect, useState } from 'react';
import config from '../constants';
import { ArrowRightOnRectangleIcon, TrashIcon, PlusIcon } from '@heroicons/react/24/outline';

const DashboardPage = ({ user, recipes, onLogout, onLoadRecipes, onCreateRecipe, onDeleteRecipe }) => {
  const [newRecipe, setNewRecipe] = useState({ title: '', description: '', prepTime: 0 });

  useEffect(() => {
    onLoadRecipes();
  }, [onLoadRecipes]);

  const handleCreateRecipe = (e) => {
    e.preventDefault();
    onCreateRecipe(newRecipe);
    setNewRecipe({ title: '', description: '', prepTime: 0 });
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}!</h1>
            <p className="text-sm text-gray-500">You are logged in as a '{user?.role}'.</p>
          </div>
          <div className="flex items-center space-x-4">
             <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors">Admin Panel</a>
            <button onClick={onLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-red-600 transition-all flex items-center">
              <ArrowRightOnRectangleIcon className="h-5 w-5 mr-2" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-xl shadow-md sticky top-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-900">Add a New Recipe</h2>
              <form onSubmit={handleCreateRecipe} className="space-y-4">
                <input type="text" placeholder="Recipe Title" value={newRecipe.title} onChange={(e) => setNewRecipe({ ...newRecipe, title: e.target.value })} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" required />
                <textarea placeholder="Short Description" value={newRecipe.description} onChange={(e) => setNewRecipe({ ...newRecipe, description: e.target.value })} className="w-full p-2 border rounded-md h-24 focus:ring-2 focus:ring-blue-500" />
                <input type="number" placeholder="Prep Time (mins)" value={newRecipe.prepTime} onChange={(e) => setNewRecipe({ ...newRecipe, prepTime: parseInt(e.target.value, 10) || 0 })} className="w-full p-2 border rounded-md focus:ring-2 focus:ring-blue-500" required />
                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md font-semibold hover:bg-blue-700 transition-all flex items-center justify-center">
                  <PlusIcon className="h-5 w-5 mr-2" />
                  <span>Create Recipe</span>
                </button>
              </form>
            </div>
          </div>
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Available Recipes</h2>
            {recipes.length === 0 ? (
              <div className="text-center py-10 bg-white rounded-xl shadow-md">
                <p className="text-gray-500">No recipes found. Add your first one!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {recipes.map(recipe => (
                  <div key={recipe.id} className="bg-white rounded-xl shadow-md p-5 flex items-start space-x-4 transition-shadow hover:shadow-lg">
                    <img src={recipe.photo?.thumbnail?.url || 'https://placehold.co/400x300'} alt={recipe.title} className="w-32 h-24 object-cover rounded-lg flex-shrink-0" />
                    <div className="flex-grow">
                      <h3 className="font-bold text-lg text-gray-900">{recipe.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{recipe.description}</p>
                      <p className="text-xs text-gray-500 mt-2">By: {recipe.owner?.name || 'Unknown'} | Prep Time: {recipe.prepTime} mins</p>
                    </div>
                    {user?.id === recipe.owner?.id && (
                       <button onClick={() => onDeleteRecipe(recipe.id)} className="bg-red-100 text-red-700 p-2 rounded-full hover:bg-red-200 transition-colors self-start">
                         <TrashIcon className="h-5 w-5" />
                       </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
