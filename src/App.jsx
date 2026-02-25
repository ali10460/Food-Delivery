import React from 'react'
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Cards from './components/Cards';
import Food from './components/Food';

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Cards />
      <Food />
    </>
  );
}

export default App