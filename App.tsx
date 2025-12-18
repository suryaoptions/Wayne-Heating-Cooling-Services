
import React from 'react';
import LandingPage from './components/LandingPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* 
        Marketing Landing Page Only. 
        Admin and Developer UI have been removed to ensure 
        a distraction-free, customer-ready experience.
      */}
      <LandingPage />
    </div>
  );
};

export default App;
