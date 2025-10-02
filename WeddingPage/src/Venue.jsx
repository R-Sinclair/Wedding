import { useState, useRef, useEffect } from 'react';
import { 
  MapPin, 
  Users, 
  Bed, 
  Bath, 
  ChefHat,
  Car, Menu,X
} from "lucide-react";
import { Link } from 'react-router-dom';
import A from './main/1.jpeg';
import B from './main/2.jpeg'
import C from './main/3.jpeg';
import D from './main/4.jpeg'
import E from './main/5.jpeg';
import F from './main/6.jpeg'
import G from './main/7.jpeg';
import H from './main/8.jpeg'
import I from './main/9.jpeg';
import J from './main/10.jpeg'
import K from './main/11.jpeg';
import L from './main/12.jpeg'
import M from './main/13.jpeg';
import N from './main/14.jpeg'
import O from './main/15.jpeg';
import P from './main/16.jpeg'



function Venue() {
  const villaImages = [A,B,C,D,E,F,G,H,I,J,K,L,M,N,O,P];
  const address = "Palais Freedom, Marrakech, Morocco";
  const mapRef = useRef(null);
  const [error, setError] = useState(null);
    const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // If maps already loaded, just init
    if (window.google && window.google.maps) {
      initMap();
      return;
    }

    // Only add the script once
    if (!document.querySelector('script[src*="maps.googleapis.com"]')) {
      const script = document.createElement("script");
      script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyAwC31nI_4mVk7aMDU2FZdx8RPuhoc6vGI`;
      script.async = true;
      script.defer = true;

      script.onload = () => {
        initMap();
      };

      script.onerror = () => {
        setError("Failed to load Google Maps");
      };

      document.head.appendChild(script);
    }
  }, []);

  const initMap = () => {
    if (!mapRef.current || !window.google) return;

    try {
      const location = { lat: 31.459314, lng: -8.058093 };

      const mapInstance = new window.google.maps.Map(mapRef.current, {
        center: location,
        zoom: 15,
        styles: [
          { featureType: "all", elementType: "geometry.fill", stylers: [{ color: "#f5f5f5" }] },
          { featureType: "water", elementType: "geometry.fill", stylers: [{ color: "#e3f2fd" }] }
        ]
      });

      new window.google.maps.Marker({
        position: location,
        map: mapInstance,
        title: address,
        icon: {
          url:
            "data:image/svg+xml;charset=UTF-8," +
            encodeURIComponent(`
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" 
                   viewBox="0 0 24 24" fill="none" 
                   stroke="rgba(95, 111, 87, 0.8)" stroke-width="2" 
                   stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            `),
          scaledSize: new window.google.maps.Size(32, 32),
        }
      });

      setError(null);
    } catch (err) {
      setError("Error occurred while loading the map.");
      console.error("Map initialization error:", err);
    }
  };
  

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
        
        .text-rose-600 {
          color: rgba(95, 111, 87, 0.8);
        }
        
        .text-rose-500 {
          color: rgba(95, 111, 87, 0.8);
        }
        
        .map-container {
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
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
      <section className="pt-24 pb-12">
        <div className="responsive-container">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-6xl font-serif text-rose-600 mb-4">
              Main Venue
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Immediate family will be located here
            </p>
            <div className="flex items-center justify-center mt-4 text-gray-600">
              <MapPin className="w-5 h-5 mr-2 text-rose-500" />
              <a href="https://maps.app.goo.gl/4HywUHjWtskLgMMY9" className="text-green hover:text-gray-500 transition-colors">
                <u>Palais freedom</u>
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
      <section id="Accommodation" className="section-spacing">
        <div className="responsive-container">
          <div className="max-w-6xl mx-auto">
            {/* About Section */}
            <div className="card mb-12">
              <h2 className="text-3xl font-serif text-rose-600 mb-6">About This Villa</h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Just 30–35 minutes from Marrakech City Centre, the villa
                 is conveniently located only 10–15 minutes from Villas 
                 3 and 4, and right next door to Villa 2. This is where our main events will take place.
              </p>
              <div className="flex items-center text-gray-600">
                <MapPin className="w-5 h-5 mr-2 text-rose-500" />
                <span>30-35 minutes from Marrakech City Centre</span>
              </div>
            </div>
                                 <div><h1 className="text-3xl mb-12 text-center text-green font-serif"></h1></div>


            {/* Map Section */}
             <div className="mt-12 text-center">
      <h3 className="text-3xl font-serif text-rose-600 mb-6">Location Map</h3>
      <div
        ref={mapRef}
        className="w-full h-96 rounded-2xl shadow-lg border border-gray-200"
      />
      {error && <p className="mt-4 text-red-600">{error}</p>}
    </div>
                     <div><h1 className="text-3xl mb-12 text-center text-green font-serif"></h1></div>

            {/* Outdoor Space Highlight */}
            <div className="card ">
              <div className="text-center">
                <h3 className="text-3xl font-serif text-rose-600 mb-4">Final Message</h3>
                <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                 The villa is absolutely gorgeous, with its stunning spaces and 
                 incredible views, and we honestly can’t wait for everyone to arrive,
                  relax, and enjoy it together—it’s going to be so special having you all there with us.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Venue;