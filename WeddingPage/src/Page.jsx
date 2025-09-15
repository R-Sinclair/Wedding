import 'tailwindcss';
import { toast } from "react-toastify";
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Heart, Calendar, MapPin, Mail, Phone, Camera, Users, Gift } from 'lucide-react';

const WeddingWebsite = () => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  
  // Form refs
  const nameRef = useRef();
  const emailRef = useRef();
  const attendingRef = useRef();
  const guestsRef = useRef();
  const dietRef = useRef();
  const messageRef = useRef();

  const galleryImages = [
    'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=800&h=600&fit=crop',
    'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&h=600&fit=crop'
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!nameRef.current.value || !emailRef.current.value || !attendingRef.current.value) {
      alert("Please fill in all required fields.");
      return;
    }

    const data = {
      name: nameRef.current.value,
      email: emailRef.current.value,
      attending: attendingRef.current.value,
      guests: guestsRef.current.value,
      diet: dietRef.current.value,
      message: messageRef.current.value
    };

    try {
      const response = await axios.post(`http://localhost:8081/Wedding/AddUsers`, data);
      if (response.status === 200 || response.status === 201) {
        alert("Information sent successfully!");
        
        // Clear form after successful submission
        nameRef.current.value = '';
        emailRef.current.value = '';
        attendingRef.current.value = '';
        guestsRef.current.value = '';
        dietRef.current.value = '';
        messageRef.current.value = '';
      }
    } catch (err) {
      console.error('Error:', err);
      if (err.response) {
        // Server responded with error status
        console.error('Response data:', err.response.data);
        console.error('Response status:', err.response.status);
        alert(`Error: ${err.response.status} - ${err.response.data?.message || 'Server error'}`);
      } else if (err.request) {
        // Request was made but no response
        console.error('No response received:', err.request);
        alert("Error: No response from server. Please check if the server is running.");
      } else {
        // Something else happened
        console.error('Error message:', err.message);
        alert("Error posting info to database");
      }
    }
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === galleryImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? galleryImages.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="min-h-screen bg-pink-50">
      {/* Custom Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        html, body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
          scroll-behavior: smooth;
          font-size: clamp(14px, 2vw, 18px);
        }
        
        .fade-in-1 {
          opacity: 0;
          animation: fadeIn 1s ease-out 0.5s forwards;
        }
        
        .fade-in-2 {
          opacity: 0;
          animation: fadeIn 1s ease-out 1s forwards;
        }
        
        .fade-in-3 {
          opacity: 0;
          animation: fadeIn 1s ease-out 1.5s forwards;
        }
        
        @keyframes fadeIn {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }
        
        .bg-gradient-pink {
          background: linear-gradient(135deg, #fdf2f8, #fce7f3);
          background-attachment: fixed;
          background-size: cover;
        }
        
        .bg-gradient-rose {
          background: linear-gradient(135deg, #fef7f7, #fdf2f8);
          background-attachment: fixed;
          background-size: cover;
        }
        
        .bg-rose-600 {
          background-color: #e11d48;
        }
        
        .bg-rose-700 {
          background-color: #be185d;
        }
        
        .text-rose-600 {
          color: #e11d48;
        }
        
        .text-rose-500 {
          color: #f43f5e;
        }
        
        .border-rose-400 {
          border-color: #fb7185;
        }
        
        .ring-rose-500 {
          --tw-ring-color: #f43f5e;
        }
        
        .hover-text-rose-600:hover {
          color: #e11d48;
        }
        
        .hover-bg-rose-700:hover {
          background-color: #be185d;
        }
        
        /* Responsive improvements */
        .responsive-container {
          width: 100%;
          max-width: 100vw;
          margin: 0 auto;
          padding: 0 clamp(1rem, 5vw, 3rem);
        }
        
        .hero-title {
          font-size: clamp(3rem, 10vw, 8rem);
          line-height: 1.1;
        }
        
        .hero-subtitle {
          font-size: clamp(1.125rem, 3vw, 2rem);
          line-height: 1.4;
        }
        
        .section-title {
          font-size: clamp(2.5rem, 6vw, 5rem);
          line-height: 1.2;
        }
        
        .section-subtitle {
          font-size: clamp(1.5rem, 4vw, 2.5rem);
          line-height: 1.3;
        }
        
        .fixed-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        
        .hero-section {
          min-height: 100vh;
          min-height: 100dvh;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }
        
        .hero-content {
          text-align: center;
          padding: 2rem;
          max-width: 90vw;
        }
        
        .hero-image {
          width: clamp(8rem, 20vw, 12rem);
          height: clamp(8rem, 20vw, 12rem);
          object-fit: cover;
        }
        
        .gallery-container {
          position: relative;
          width: 100%;
          max-width: 64rem;
          margin: 0 auto;
        }
        
        .gallery-image {
          width: 100%;
          height: clamp(20rem, 50vh, 24rem);
          object-fit: cover;
        }
        
        .gallery-button {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          border: none;
          border-radius: 50%;
          width: clamp(2.5rem, 6vw, 3.5rem);
          height: clamp(2.5rem, 6vw, 3.5rem);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
        }
        
        .gallery-button:hover {
          background: rgba(255, 255, 255, 1);
          transform: translateY(-50%) scale(1.1);
        }
        
        .gallery-button-left {
          left: clamp(0.5rem, 2vw, 1rem);
        }
        
        .gallery-button-right {
          right: clamp(0.5rem, 2vw, 1rem);
        }
        
        .form-container {
          width: 100%;
          max-width: 42rem;
          margin: 0 auto;
          padding: 0 1rem;
        }
        
        .form-input, .form-select, .form-textarea {
          width: 100%;
          font-size: clamp(0.875rem, 2vw, 1rem);
          padding: clamp(0.75rem, 2vw, 1rem);
        }
        
        .section-spacing {
          padding: clamp(3rem, 8vw, 5rem) 0;
        }
        
        .card {
          background: white;
          border-radius: 0.75rem;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
          padding: clamp(1.5rem, 4vw, 2rem);
          width: 100%;
          margin: 0 auto;
        }
        
        @media (max-width: 768px) {
          .mobile-nav-hidden {
            display: none;
          }
          
          .mobile-hero-spacing {
            padding-top: 5rem;
          }
        }
        
        @media screen and (max-device-width: 480px) {
          html {
            -webkit-text-size-adjust: 100%;
            -ms-text-size-adjust: 100%;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed-nav" style={{backgroundColor: 'rgba(255, 255, 255, 0.9)'}}>
        <div className="responsive-container">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-serif text-rose-600">
              <Heart className="inline w-6 h-6 mr-2" />
              Inaya & Reuben
            </div>
            <div className="hidden md:flex space-x-8 mobile-nav-hidden">
              <a href="#home" className="text-gray-700 hover-text-rose-600 transition-colors">Home</a>
              <a href="#story" className="text-gray-700 hover-text-rose-600 transition-colors">Our Story</a>
              <a href="#details" className="text-gray-700 hover-text-rose-600 transition-colors">Details</a>
              <a href="#gallery" className="text-gray-700 hover-text-rose-600 transition-colors">Gallery</a>
              <a href="#rsvp" className="text-gray-700 hover-text-rose-600 transition-colors">RSVP</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section bg-gradient-rose">
        <div className="hero-content mobile-hero-spacing">
          <div className="mb-8 opacity-0" style={{animation: 'fadeIn 1s ease-out forwards'}}>
            <img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?w=300&h=300&fit=crop&crop=faces"
              alt="Inaya and Reuben"
              className="hero-image rounded-full mx-auto mb-8 shadow-xl border-4 border-white"
            />
          </div>
          <h1 className="hero-title font-serif text-rose-600 mb-4 fade-in-1">
            Inaya & Reuben
          </h1>
          <p className="hero-subtitle text-gray-700 mb-8 fade-in-2 max-w-4xl mx-auto">
            Together forever, never apart. Maybe in distance, but never in heart.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-gray-600 fade-in-3">
            <div className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              <span>April 11th, 2026</span>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 mr-2" />
              <span>Marrakesh, Morocco</span>
            </div>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-rose-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-rose-600 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section id="story" className="section-spacing bg-white">
        <div className="responsive-container">
          <h2 className="section-title font-serif text-center text-rose-600 mb-16">Our Love Story</h2>
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center mb-12">
              <div>
                <h3 className="section-subtitle font-serif text-rose-500 mb-4">How We Met</h3>
                <p className="text-gray-700 leading-relaxed text-base lg:text-lg">
                  At school, Inaya had a crush on Reuben. What started as stolen glances across the classroom 
                  blossomed into a beautiful friendship that would eventually become something much more special. 
                  Their connection was undeniable from the very beginning.
                </p>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1523050854058-8df90110c9d1?w=500&h=400&fit=crop"
                  alt="School memories"
                  className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="relative order-2 md:order-1">
                <img 
                  src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=500&h=400&fit=crop"
                  alt="Proposal"
                  className="rounded-lg shadow-lg w-full h-64 md:h-80 object-cover"
                />
              </div>
              <div className="order-1 md:order-2">
                <h3 className="section-subtitle font-serif text-rose-500 mb-4">The Proposal</h3>
                <p className="text-gray-700 leading-relaxed text-base lg:text-lg">
                  Three years later, Reuben surprised Inaya with a romantic proposal.
                  Surrounded by fairy lights and filled with nervous excitement, he got down on one knee 
                  and asked the question that changed everything. Of course, she said yes!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wedding Details Section */}
      <section id="details" className="section-spacing bg-gradient-pink">
        <div className="responsive-container">
          <h2 className="section-title font-serif text-center text-rose-600 mb-16">Wedding Details</h2>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            <div className="card">
              <h3 className="section-subtitle font-serif text-rose-500 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-3" />
                Ceremony
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Date & Time</h4>
                  <p className="text-gray-600">Friday, April 11th, 2026 at 4:00 PM</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Location</h4>
                  <p className="text-gray-600">Palais de la Bahia<br />Marrakesh, Morocco</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Dress Code</h4>
                  <p className="text-gray-600">Formal Moroccan Inspired Attire</p>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 className="section-subtitle font-serif text-rose-500 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-3" />
                Reception
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Time</h4>
                  <p className="text-gray-600">6:00 PM - 12:00 AM</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Location</h4>
                  <p className="text-gray-600">La Maison Arabe<br />Marrakesh, Morocco</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Dinner & Dancing</h4>
                  <p className="text-gray-600">Traditional Moroccan feast followed by dancing under the stars</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-12 text-center">
            <div className="card max-w-2xl">
              <h3 className="section-subtitle font-serif text-rose-500 mb-4">Accommodations</h3>
              <p className="text-gray-700 mb-4 text-base lg:text-lg">
                We have reserved a block of rooms at La Maison Arabe for our guests traveling from afar.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="flex items-center justify-center">
                  <Phone className="w-4 h-4 mr-2 text-rose-500" />
                  <span className="text-gray-600">+212 5243-87010</span>
                </div>
                <div className="flex items-center justify-center">
                  <Mail className="w-4 h-4 mr-2 text-rose-500" />
                  <span className="text-gray-600">info@lamaisonarabe.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section-spacing bg-white">
        <div className="responsive-container">
          <h2 className="section-title font-serif text-center text-rose-600 mb-16">Gallery</h2>
          <div className="gallery-container">
            <div className="relative">
              <img 
                src={galleryImages[currentImageIndex]}
                alt="Gallery"
                className="gallery-image rounded-lg shadow-lg"
              />
              <button 
                onClick={prevImage}
                className="gallery-button gallery-button-left"
              >
                <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextImage}
                className="gallery-button gallery-button-right"
              >
                <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="flex justify-center mt-6 space-x-2">
              {galleryImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentImageIndex ? 'bg-rose-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className="section-spacing bg-gradient-pink">
        <div className="responsive-container">
          <h2 className="section-title font-serif text-center text-rose-600 mb-16">RSVP</h2>
          <div className="form-container">
            <div className="card">
              <p className="text-center text-gray-700 mb-8">
                We can't wait to celebrate with you! Please let us know if you'll be joining us by March 1st, 2026.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name *</label>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      className="form-input border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-medium mb-2">Email *</label>
                    <input
                      ref={emailRef}
                      type="email"
                      required
                      className="form-input border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Will you be attending? *</label>
                  <select
                    ref={attendingRef}
                    required
                    className="form-select border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                  >
                    <option value="">Please select</option>
                    <option value="yes">Yes, I'll be there!</option>
                    <option value="no">Sorry, I can't make it</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Number of Guests</label>
                  <textarea
                    ref={guestsRef}
                    rows = "3"
                    className="form-select border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Dietary Restrictions</label>
                  <textarea
                    ref={dietRef}
                    rows="3"
                    className="form-textarea border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    placeholder="Please let us know about any dietary restrictions or allergies..."
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Message to the Couple</label>
                  <textarea
                    ref={messageRef}
                    rows="4"
                    className="form-textarea border border-gray-300 rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    placeholder="Share a message, memory, or well wishes..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-rose-600 text-white py-3 px-6 rounded-lg hover-bg-rose-700 transition-colors font-medium text-lg"
                >
                  Send RSVP
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-gray-200">
        <div className="responsive-container text-center">
          <div className="mb-6">
            <Heart className="w-8 h-8 text-rose-600 mx-auto mb-4" />
            <h3 className="text-2xl font-serif text-rose-600">Inaya & Reuben</h3>
            <p className="text-gray-600">April 11th, 2026</p>
          </div>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-gray-600 hover-text-rose-600 transition-colors">
              <Gift className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-600 hover-text-rose-600 transition-colors">
              <Camera className="w-6 h-6" />
            </a>
            <a href="#" className="text-gray-600 hover-text-rose-600 transition-colors">
              <Mail className="w-6 h-6" />
            </a>
          </div>
          <p className="text-gray-500 text-sm">
            Made with love for our special day
          </p>
        </div>
      </footer>
    </div>
  );
};

export default WeddingWebsite;