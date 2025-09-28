import React, { useState } from 'react';
import config from '../constants';
import { ArrowRightIcon, BookOpenIcon, UsersIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

const LandingPage = ({ onLogin }) => {
  const [email, setEmail] = useState('user@manifest.build');
  const [password, setPassword] = useState('password');

  const handleDemoLogin = (e) => {
    e.preventDefault();
    onLogin(email, password);
  };

  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="absolute top-0 left-0 right-0 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
           <h1 className="text-2xl font-bold text-gray-900">FoodApp</h1>
           <a href={`${config.BACKEND_URL}/admin`} target="_blank" rel="noopener noreferrer" className="bg-gray-100 text-gray-800 px-4 py-2 rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">Admin Panel</a>
        </div>
      </header>

      <main>
        <section className="min-h-screen flex items-center bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
            <div className="py-20">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
                Share Your Culinary Creations
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Discover and share amazing recipes from around the world. A complete app built with React and a Manifest-powered backend.
              </p>
              <form onSubmit={handleDemoLogin} className="mt-8 p-6 bg-white rounded-xl shadow-lg border border-gray-200">
                <h3 className="font-semibold text-gray-900">Login as Demo User</h3>
                <p className="text-sm text-gray-500 mb-4">Default credentials are provided.</p>
                <div className="space-y-4">
                   <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" required />
                   <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500" required />
                </div>
                <button type="submit" className="mt-6 w-full bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-all flex items-center justify-center">
                  <span>Enter Dashboard</span>
                  <ArrowRightIcon className="h-5 w-5 ml-2" />
                </button>
              </form>
            </div>
            <div className="hidden md:block">
              <img src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1600" alt="Delicious food" className="rounded-2xl shadow-2xl" />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;
