"use client";

import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroSection from '../components/home/HeroSection';
import ServicesPreview from '../components/home/ServicesPreview';
import AboutPreview from '../components/home/AboutPreview';
import WhyChooseUs from '../components/home/WhyChooseUs';
import ContactSection from '../components/home/ContactSection';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar /> 
      
      <HeroSection />
      
      <section id="services">
        <ServicesPreview />
      </section>
      
      <section id="about">
        <AboutPreview />
      </section>

      <section id="why-choose-us">
        <WhyChooseUs />
      </section>

      <section id="contact">
        <ContactSection />
      </section>
      
      <Footer />
    </main>
  );
}