import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home'; 
import CatalogPage from './pages/CatalogPage'; 

import './App.css';

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />

      <main className="flex-grow-1"> 
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<CatalogPage />} />
        </Routes>
      </main>
      
      <Footer />
    </div>
  );
}

export default App;