import React from 'react';
import '../styles/HomePage.css';
import Header from '../components/Header';
import ServiceGrid from '../components/ServiceGrid';
import Footer from '../components/Footer';

function HomePage() {
  return (
    <>
      <Header />
      <ServiceGrid />
      <Footer />
    </>
  );
}

export default HomePage;
