"use client";

import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import AboutHeader from '../../components/about/AboutHeader';
import AboutIntro from '../../components/about/AboutIntro';
import VisionMission from '../../components/about/VisionMission';
import CommitmentSection from '../../components/about/CommitmentSection';
import DetailedServices from '../../components/about/DetailedServices';

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar activePage="about" />
      <AboutHeader />
      <AboutIntro />
      <VisionMission />
      <CommitmentSection />
      <DetailedServices />
      <Footer />
    </main>
  );
}