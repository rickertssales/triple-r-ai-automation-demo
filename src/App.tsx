import { useState } from 'react';
import Hero from './components/Hero';
import Features from './components/Features';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

function App() {
  const [showBookingForm, setShowBookingForm] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white">
      <Hero onBookCall={() => setShowBookingForm(true)} />
      <Features />
      <Footer />

      {showBookingForm && (
        <BookingForm onClose={() => setShowBookingForm(false)} />
      )}
    </div>
  );
}

export default App;
