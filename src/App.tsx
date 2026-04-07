/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedPackages from './components/FeaturedPackages';
import WhyChooseUs from './components/WhyChooseUs';
import LuxuryExperience from './components/LuxuryExperience';
import PopularDestinations from './components/PopularDestinations';
import Testimonials from './components/Testimonials';
import InquiryForm from './components/InquiryForm';
import Footer from './components/Footer';

export default function App() {
  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedPackages />
      <WhyChooseUs />
      <LuxuryExperience />
      <PopularDestinations />
      <Testimonials />
      <InquiryForm />
      <Footer />
    </main>
  );
}

