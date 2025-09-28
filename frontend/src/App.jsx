import React, { useState, useEffect } from 'react';
import Manifest from '@mnfst/sdk';
import LandingPage from './screens/LandingPage';
import DashboardPage from './screens/DashboardPage';
import { testBackendConnection } from './services/apiService';
import config from './constants';
import './index.css';

function App() {
  const [user, setUser] = useState(null);
  const [recipes, setRecipes] = useState([]);
  const [currentScreen, setCurrentScreen] = useState(null); // Start with null to show loading
  const [backendConnected, setBackendConnected] = useState(false);

  const manifest = new Manifest({ 
    baseURL: config.BACKEND_URL, 
    appId: config.APP_ID 
  });

  useEffect(() => {
    const initializeApp = async () => {
      console.log('🚀 [APP] Initializing application...');
      const connectionResult = await testBackendConnection();
      setBackendConnected(connectionResult.success);

      if (connectionResult.success) {
        console.log('✅ [APP] Backend connection successful.');
        try {
          const currentUser = await manifest.from('User').me();
          setUser(currentUser);
          setCurrentScreen('dashboard');
          console.log('✅ [APP] User is logged in.');
        } catch (error) {
          setUser(null);
          setCurrentScreen('landing');
          console.log('🔵 [APP] No active session. Showing landing page.');
        }
      } else {
        console.error('❌ [APP] Backend connection failed:', connectionResult.error);
        setCurrentScreen('landing'); // Show landing even if backend fails
      }
    };
    initializeApp();
  }, []);

  const handleLogin = async (email, password) => {
    try {
      await manifest.login(email, password);
      const currentUser = await manifest.from('User').me();
      setUser(currentUser);
      setCurrentScreen('dashboard');
    } catch (error) {
      console.error('Login failed:', error);
      alert('Login failed. Please check your credentials.');
    }
  };

  const handleLogout = async () => {
    await manifest.logout();
    setUser(null);
    setRecipes([]);
    setCurrentScreen('landing');
  };

  const loadRecipes = async () => {
    try {
      const response = await manifest.from('Recipe').find({ 
        include: ['owner'],
        sort: { createdAt: 'desc' }
      });
      setRecipes(response.data);
    } catch (error) {
      console.error('Failed to load recipes:', error);
    }
  };

  const createRecipe = async (recipeData) => {
    try {
      const newRecipe = await manifest.from('Recipe').create(recipeData);
      // To get owner data, we refetch the list
      await loadRecipes();
    } catch (error) {
      console.error('Failed to create recipe:', error);
    }
  };

  const deleteRecipe = async (recipeId) => {
    try {
      await manifest.from('Recipe').delete(recipeId);
      setRecipes(recipes.filter(r => r.id !== recipeId));
    } catch (error) {
      console.error('Failed to delete recipe:', error);
    }
  };

  const renderContent = () => {
    if (currentScreen === null) {
      return <div className="min-h-screen flex items-center justify-center bg-gray-100">Loading...</div>;
    }
    if (currentScreen === 'dashboard' && user) {
      return (
        <DashboardPage
          user={user}
          recipes={recipes}
          onLogout={handleLogout}
          onLoadRecipes={loadRecipes}
          onCreateRecipe={createRecipe}
          onDeleteRecipe={deleteRecipe}
        />
      );
    }
    return <LandingPage onLogin={handleLogin} />;
  };

  return (
    <div>
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
        <div className={`w-3 h-3 rounded-full ${backendConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
        <span className="text-sm text-gray-600 font-medium">
          {backendConnected ? 'Backend Connected' : 'Backend Disconnected'}
        </span>
      </div>
      {renderContent()}
    </div>
  );
}

export default App;
