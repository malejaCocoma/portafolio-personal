import React, { useState } from 'react';
import { Portfolio } from './components/Portfolio';
import { LoginForm } from './components/LoginForm';
import { AdminPanel } from './components/AdminPanel';
import { useAuth } from './hooks/useAuth';

type View = 'portfolio' | 'login' | 'admin';

function App() {
  const [currentView, setCurrentView] = useState<View>('portfolio');
  const { user, loading, signIn, signOut } = useAuth();

  const handleAdminClick = () => {
    if (user) {
      setCurrentView('admin');
    } else {
      setCurrentView('login');
    }
  };

  const handleLogin = async (email: string, password: string) => {
    const result = await signIn(email, password);
    if (!result.error) {
      setCurrentView('admin');
    }
    return result;
  };

  const handleLogout = async () => {
    await signOut();
    setCurrentView('portfolio');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (currentView === 'login') {
    return <LoginForm onLogin={handleLogin} />;
  }

  if (currentView === 'admin' && user) {
    return <AdminPanel onLogout={handleLogout} />;
  }

  return <Portfolio onAdminClick={handleAdminClick} />;
}

export default App;