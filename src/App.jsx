
import React from 'react';
import Navbar from './components/Navbar';
import AppRoutes from './routes/AppRoutes';
import Footer from './components/Footer';

const App = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">

      
      <Navbar />

      
      <main className="flex-1">
        <AppRoutes />
      </main>

      
      <Footer />

    </div>
  );
};

export default App;
