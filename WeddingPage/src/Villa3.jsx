import React, { useState } from "react";
import { Link } from "react-router-dom";
import A from './Villa3/1.jpeg';
import B from './Villa3/2.jpeg';
import C from './Villa3/3.jpeg';
import D from './Villa3/4.jpeg';
import E from './Villa3/5.jpeg';
import F from './Villa3/6.jpeg';
import G from './Villa3/7.jpeg';
import H from './Villa3/8.jpeg';
import I from './Villa3/9.jpeg';
import J from './Villa3/10.jpeg';
import K from './Villa3/11.jpeg';
import L from './Villa3/12.jpeg';
import M from './Villa3/13.jpeg';
import N from './Villa3/14.jpeg';
import O from './Villa3/15.jpeg';
import P from './Villa3/16.jpeg';
import { 
  Heart, Menu, X ,
  MapPin, 
  Users, 
  Bed, 
  Bath, 
  Waves, 
  ChefHat,
  Car,
  Home,
  Star,
  Dumbbell,
  Tv,
  Flame,
  Activity,
  DollarSign,
  
} from "lucide-react";

function Villa3() {


   const [isOpen, setIsOpen] = useState(false);
  const villaImages = [
    A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P
  ];

  

  return (
    <div className="min-h-screen ">
      {/* Custom Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        html, body {
         font-family: Garamond, serif;
          color: rgba(95, 111, 87, 0.8);

          margin: 0;
          padding: 0;
          overflow-x: hidden;
          scroll-behavior: smooth;
        }
        
        .fixed-nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        
        .responsive-container {
          width: 100%;
          max-width: 100vw;
          margin: 0 auto;
          padding: 0 clamp(1rem, 5vw, 3rem);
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
        
        .gallery-container {
          position: relative;
          width: 100%;
          margin: 0 auto;
        }
        
        .gallery-image {
          width: 100%;
          height: clamp(20rem, 60vh, 32rem);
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
         .text-gray-800{
           color: rgba(95, 111, 87, 0.8)
           }

            .text-gray-700{
           color: rgba(95, 111, 87, 0.8)
           }
        .text-rose-600 {
          color: rgba(95, 111, 87, 0.8);
        }
        
        .text-rose-500 {
          color: rgba(95, 111, 87, 0.8);
        }
        
        .bg-rose-600 {
          background-color: #ffffffff;
        }
        
        .hover-bg-rose-700:hover {
          background-color: #ffffffff;
        }
        
        .bg-gradient-rose {
          background: linear-gradient(135deg, #ffffffff, #ffffffff);
        }
        
        .bg-gradient-gold {
          background: linear-gradient(135deg, #ffffffff, #ffffffff);
        }
        
        .feature-icon {
          background: linear-gradient(135deg, #ffffffff, #ffffffff);
          border-radius: 50%;
          padding: 1rem;
          display: inline-flex;
          margin-bottom: 1rem;
        }
        
       .luxury-badge {
          background: linear-gradient(135deg, rgba(106, 165, 77, 0.8), rgba(95, 111, 87, 0.8));
          color: white;
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 1rem;
        }
          
        .Accommodation-button:hover {
          background: rgba(255, 255, 255, 1);
          transform: translateY(-50%) scale(1.1);
        }
        
        @media (max-width: 768px) {
          .mobile-nav-hidden {
            display: none;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="fixed-nav bg-white">
      <div className="responsive-container">
        <div className="flex justify-between items-center py-4">
          <div className="text-2xl font-serif text-green">Inaya & Reuben</div>

          {/* Mobile menu button */}
          <button 
            className="md:hidden text-green"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6"/> : <Menu className="w-6 h-6"/>}
          </button>

          {/* Links */}
          <div className="hidden md:flex space-x-8">
      <Link to="/" className="text-green hover:text-gray-500">Home</Link>
            <a href="#Accommodation" className="text-green hover:text-gray-500">More Information</a>
            <Link to="/Venue" className="text-green hover:text-gray-500">Venue</Link>
            <Link to="/VillaCR" className="text-green hover:text-gray-500">Villas</Link>
            <Link to="/Hotels" className="text-green hover:text-gray-500">Hotels</Link>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="flex flex-col space-y-4 mt-2 md:hidden">
           <Link to="/" className="text-green hover:text-gray-500">Home</Link>
            <a href="#Accommodation" className="text-green hover:text-gray-500">More Information</a>
            <Link to="/Venue" className="text-green hover:text-gray-500">Venue</Link>
            <Link to="/VillaCR" className="text-green hover:text-gray-500">Villas</Link>
            <Link to="/Hotels" className="text-green hover:text-gray-500">Hotels</Link>
          </div>
        )}
      </div>
    </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-12 ">
        <div className="responsive-container">
          <div className="text-center mb-8">
            <div className="luxury-badge mb-4">
              <Star className="inline w-5 h-5 mr-2" />
              LUXURY VILLA
            </div>
            <h1 className="text-4xl md:text-6xl font-serif text-rose-600 mb-4">
              6 Bedroom Villa
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Luxurious villa with all the facilities of a hotel in a private setting
            </p>
            <div className="flex items-center justify-center mt-4 text-gray-600">
              <MapPin className="w-5 h-5 mr-2 text-rose-500" />
              <a href="https://maps.app.goo.gl/uk6L9Ckm141eKGAW7" className="text-green hover:text-gray-500 transition-colors text-lg              ">
                Location - <u>Villa Aaliyah</u>
              </a> 
            </div>
          </div>
        </div>
      </section>

      {/* Villa Gallery */}
     <section className="section-spacing">
        <div className="responsive-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {villaImages.map((img, idx) => (
              <img 
                key={idx}
                src={img}
                alt={`Villa ${idx + 1}`}
                className="w-full h-64 object-cover rounded-lg shadow-md hover:scale-105 transition-transform"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Villa Details */}
      <section id = "Accommodation" className="section-spacing">
        <div className="responsive-container">
          <div className="max-w-6xl mx-auto">
            {/* About Section */}
            <div className="card mb-12">
              <h2 className="text-3xl font-serif text-rose-600 mb-6">About This Luxury Villa</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
               Just 25 minutes from Marrakech City Centre, this six-bedroom villa offers 
               hotel-style amenities in a private setting, providing the perfect accommodation for our wedding celebration.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="flex items-center text-gray-600">
                  <Users className="w-5 h-5 mr-2 text-rose-500" />
                  <span>Up to 12 guests</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Bed className="w-5 h-5 mr-2 text-rose-500" />
                  <span>6 En-suite bedrooms</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <MapPin className="w-5 h-5 mr-2 text-rose-500" />
                  <span>25 mins to city center</span>
                </div>
              </div>
            </div>
             <div><h1 className="text-3xl mb-12 text-center text-green font-serif"></h1></div>

            {/* Key Features Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Bed className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">6 Double Bedrooms</h3>
                <p className="text-gray-600">All en-suite with luxury amenities</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Home className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Modern Design</h3>
                <p className="text-gray-600">Contemporary luxury throughout</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Users className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Large Living Area</h3>
                <p className="text-gray-600">Amazing spacious communal spaces</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Activity className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Padel Court</h3>
                <p className="text-gray-600">Private sports facility</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Waves className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Bali Stone Pool</h3>
                <p className="text-gray-600">Private pool with heating option</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Dumbbell className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Private Gym</h3>
                <p className="text-gray-600">Fully equipped fitness center</p>
              </div>
            </div>
<div></div>
            {/* Sports & Entertainment Facilities */}
            <div className="card mb-12 bg-gradient-gold">
              <h3 className="text-3xl font-serif text-gray-800 mb-6 text-center">
                Incredible Outdoor & Entertainment Facilities
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="text-center">
                  <Activity className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <h4 className="font-semibold text-gray-800 mb-1">Padel Court</h4>
                  <p className="text-sm text-gray-600">Professional court</p>
                </div>
                <div className="text-center">
                  <Activity className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <h4 className="font-semibold text-gray-800 mb-1">Half Basketball Court</h4>
                  <p className="text-sm text-gray-600">Shoot some hoops</p>
                </div>
                <div className="text-center">
                  <Activity className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <h4 className="font-semibold text-gray-800 mb-1">Football Pitch</h4>
                  <p className="text-sm text-gray-600">Mini football games</p>
                </div>
                <div className="text-center">
                  <Activity className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <h4 className="font-semibold text-gray-800 mb-1">Table Tennis</h4>
                  <p className="text-sm text-gray-600">Indoor entertainment</p>
                </div>
              </div>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <Tv className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <h4 className="font-semibold text-gray-800 mb-1">Outdoor TV</h4>
                  <p className="text-sm text-gray-600">Entertainment under the stars</p>
                </div>
                <div className="text-center">
                  <Flame className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <h4 className="font-semibold text-gray-800 mb-1">Fire Pit</h4>
                  <p className="text-sm text-gray-600">Cozy evening gatherings</p>
                </div>
                <div className="text-center">
                  <Dumbbell className="w-12 h-12 mx-auto mb-3 text-gray-700" />
                  <h4 className="font-semibold text-gray-800 mb-1">Private Gym</h4>
                  <p className="text-sm text-gray-600">Stay fit during your stay</p>
                </div>
              </div>
            </div>
   <div><h1 className="text-3xl mb-12 text-center text-green font-serif"></h1></div>
            {/* Services & Amenities */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="card">
                <h3 className="text-2xl font-serif text-rose-500 mb-6">Accommodation Details</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Bed className="w-5 h-5 mr-3 text-rose-500" />
                    <span>6 Double En-suite Bedrooms</span>
                  </li>
                  <li className="flex items-center">
                    <Bath className="w-5 h-5 mr-3 text-rose-500" />
                    <span>Modern Bathrooms</span>
                  </li>
                  <li className="flex items-center">
                    <Users className="w-5 h-5 mr-3 text-rose-500" />
                    <span>Accommodates up to 12 guests</span>
                  </li>
                  <li className="flex items-center">
                    <Home className="w-5 h-5 mr-3 text-rose-500" />
                    <span>Large Living Area</span>
                  </li>
                  <li className="flex items-center">
                    <ChefHat className="w-5 h-5 mr-3 text-rose-500" />
                    <span>Fully Fitted Kitchen</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h3 className="text-2xl font-serif text-rose-500 mb-6">Included Services</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <ChefHat className="w-5 h-5 mr-3 text-rose-500" />
                    <span>Dedicated Cook</span>
                  </li>
                  <li className="flex items-center">
                    <Users className="w-5 h-5 mr-3 text-rose-500" />
                    <span>Maid Service</span>
                  </li>
                  <li className="flex items-center">
                    <Car className="w-5 h-5 mr-3 text-rose-500" />
                    <span>Transport Available</span>
                  </li>
                </ul>
              </div>
            </div>
</div>
        </div>
      </section>
    </div>
  );
}

export default Villa3;