import React, {useState, useRef } from "react";
import A from './14BedVilla/1.jpeg';
import B from './14BedVilla/2.jpeg'
import C from './14BedVilla/3.jpeg';
import D from './14BedVilla/4.jpeg'
import E from './14BedVilla/5.jpeg';
import F from './14BedVilla/6.jpeg'
import G from './14BedVilla/7.jpeg';
import H from './14BedVilla/8.jpeg'
import I from './14BedVilla/9.jpeg';
import J from './14BedVilla/10.jpeg'
import K from './14BedVilla/11.jpeg';
import L from './14BedVilla/12.jpeg'
import M from './14BedVilla/13.jpeg';
import N from './14BedVilla/14.jpeg'
import O from './14BedVilla/15.jpeg';
import P from './14BedVilla/16.jpeg'
import { Link } from "react-router-dom";
import { 
  Heart, 
  MapPin, 
  Users, 
  Bed, 
  Bath, 
  Waves, 
  Shield, 
  ChefHat,
  Car,
  Home,
  Star,
  Phone,
  Mail,Menu, X
} from "lucide-react";

function Villa2() {
  
  const [isOpen, setIsOpen] = useState(false);
 const villaImages = [
     A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P// Villa exterior
  ]


  

  return (
    <div className="min-h-screen bg-white">
      {/* Custom Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        html, body {
                 color: rgba(95, 111, 87, 0.8);
         font-family: Garamond, serif;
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
        
        .background-gallery-section {
          position: relative;
          height: clamp(20rem, 60vh, 32rem);
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          border-radius: 0.5rem;
          transition: background-image 1s ease-in-out;
          overflow: hidden;
        }
        
        .background-gallery-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            45deg, 
            rgba(0, 0, 0, 0.2) 0%, 
            rgba(0, 0, 0, 0.05) 50%, 
            rgba(0, 0, 0, 0.2) 100%
          );
        }
        
       
        .Accommodation-button:hover {
          background: rgba(255, 255, 255, 1);
          transform: translateY(-50%) scale(1.1);
        }
        
        
        
        .text-rose-600 {
          color: rgba(95, 111, 87, 0.8);
        }
        
        .text-rose-500 {
          color:rgba(95, 111, 87, 0.8);
        }
        
        .bg-rose-600 {
          background-color: rgba(255,255,255,1);
        }
        
        .hover-bg-rose-700:hover {
          background-color: :rgba(186, 227, 165, 0.8);
        }
        
        .bg-gradient-rose {
          background: linear-gradient(135deg, #fef7f7, #fdf2f8);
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
        
        .feature-icon {
          background: linear-gradient(135deg, #ffffffff, #ffffffff);
          border-radius: 50%;
          padding: 1rem;
          display: inline-flex;
          margin-bottom: 1rem;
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
              14 Bedroom Villa
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              For our Groom and Bridal party
            </p>
             <div className="flex items-center justify-center mt-4 text-gray-600">
                          <MapPin className="w-5 h-5 mr-2 text-rose-500" />
                          <a href="https://www.google.com/maps/search/31.459936,+-8.054464?entry=tts&g_ep=EgoyMDI1MDYzMC4wIPu8ASoASAFQAw%3D%3D&skid=848878c3-5698-4a19-94a9-4c92ac67aa01" className="text-green hover:text-gray-500 transition-colors text-lg">
                Location - <u>Palais Medali</u>
              </a> 
                        </div>
          </div>
        </div>
      </section>

     
      {/* Villa Gallery Grid */}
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
      <section id = "Accommodation" className="section-spacing ">
        <div className="responsive-container">
          <div className="max-w-6xl mx-auto">
            {/* About Section */}
            <div className="card mb-12">
              <h2 className="text-3xl font-serif text-rose-600 mb-6">About This Villa</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Located 30-35 minutes from Marrakech City Centre, this 14-bedroom villa is 
                ideal for large groups who want to stay together. A combination of excellent service 
                and hotel-style amenities make this villa a great choice for  stay during our 
                wedding celebration.
              </p>
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-2 text-rose-500" />
                <span>30-35 minutes from Marrakech City Centre</span>
              </div>
            </div>
             <div><h1 className="text-3xl mb-12 text-center text-green font-serif"></h1></div>

            {/* Key Features */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Bed className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">14 Double Bedrooms</h3>
                <p className="text-gray-600">All en-suite with modern amenities</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Home className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Modern Moroccan Design</h3>
                <p className="text-gray-600">Authentic style with contemporary comfort</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Users className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Large Living Area</h3>
                <p className="text-gray-600">Spacious communal areas for gathering</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <ChefHat className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Fully Fitted Kitchen</h3>
                <p className="text-gray-600">Complete with maid and cook service</p>
              </div>

              <div className="text-center">
                <div className="feature-icon mx-auto">
                  <Waves className="w-8 h-8 text-rose-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">Swimming Pool</h3>
                <p className="text-gray-600">Can be heated for your comfort</p>
              </div>

              
            </div>

            {/* Amenities Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="card">
                <h3 className="text-2xl font-serif text-rose-500 mb-6">Accommodation</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <Bed className="w-5 h-5 mr-3 " />
                    <span>14 Double En-suite Bedrooms</span>
                  </li>
                  <li className="flex items-center">
                    <Bath className="w-5 h-5 mr-3 t" />
                    <span>14 Private Bathrooms</span>
                  </li>
                  <li className="flex items-center">
                    <Users className="w-5 h-5 mr-3 " />
                    <span>Accommodates up to 28 guests</span>
                  </li>
                </ul>
              </div>

              <div className="card">
                <h3 className="text-2xl font-serif text-rose-500 mb-6">Services Included</h3>
                <ul className="space-y-3">
                  <li className="flex items-center">
                    <ChefHat className="w-5 h-5 mr-3 text-" />
                    <span>Dedicated Cook</span>
                  </li>
                  <li className="flex items-center">
                    <Users className="w-5 h-5 mr-3 text-" />
                    <span>Maid Service</span>
                  </li>
                  <li className="flex items-center">
                    <Car className="w-5 h-5 mr-3 text" />
                    <span>Transport Available</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Outdoor Space Highlight */}
            <div className="card ">
              <div className="text-center">
                <h3 className="text-3xl font-serif text-rose-600 mb-4">Incredible Outdoor Space</h3>
                <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                  Enjoy the beautiful Moroccan weather in our expansive outdoor areas, complete with 
                  a swimming pool that can be heated, lounging areas, and stunning views of the surrounding landscape.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Villa2;