import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Navbar from './components/bento/Navbar';
import Footer from './components/bento/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Works from './pages/Works';
import Services from './pages/Services';
import Contact from './pages/Contact';
import WelcomeModal from './components/WelcomeModal';
import ChatWidget from './components/ChatWidget';
import { ThemeProvider } from './components/ThemeProvider';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-brand-bg text-brand-text font-sans selection:bg-brand-accent selection:text-white pb-12 flex flex-col transition-colors duration-300">
          <WelcomeModal />
          <Navbar />

          <main className="flex-grow max-w-7xl mx-auto px-4 lg:px-0 pt-8 w-full">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/works" element={<Works />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </main>

          <Footer />
          <ChatWidget />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
