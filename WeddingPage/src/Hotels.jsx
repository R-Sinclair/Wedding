import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ExternalLink, MapPin, Star, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";

function Hotels() {
  const [currentImageIndexes, setCurrentImageIndexes] = useState({});
  const [isOpen, setIsOpen] = useState(false);
  const hotels = [
  {
  name: 'Sumahan suites & spa',
  description: 'Experience luxury and tranquility at Sumahan suites & spa, featuring spacious rooms, elegant interiors, a relaxing spa, and stunning views of the Atlas Mountains.',
  images: [
    'https://cf.bstatic.com/xdata/images/hotel/max1024x768/470884189.jpg?k=a8c310abb3ee5e1949ecb3c4ba2b6a84c734efdb18532ebbc97ab90abdd1ad64&o=g',
    'https://cf.bstatic.com/xdata/images/hotel/max1024x768/471024304.jpg?k=baef4c3b13e0ae5d8005e0284c950c727fe8dfa8af2747b38632775f8f46a526&o=',
    'https://cf.bstatic.com/xdata/images/hotel/max1024x768/613058439.jpg?k=4e8f157e0b347aadc8e83cf4ca1fc7b7d07631c1d60e93773b8012b87bc1999f&o=',
    'https://cf.bstatic.com/xdata/images/hotel/max1024x768/370627854.jpg?k=0676b401567f50535c359f1e5ef8c95645852ebea724057005289031cae608af&o=',
    'https://cf.bstatic.com/xdata/images/hotel/max1024x768/334583698.jpg?k=00ed79f3a3558cbb9f3fdbf9fa19d330b3c3ced911b7a76f15e101eb5d7d8a5c&o='
  ],
  link: 'https://www.booking.com/hotel/ma/sumahan-suites-amp-spa.en-gb.html',
  rating: 4.4,
  type: 'Luxury Suites & Spa'
},
 {
      name: 'Aqua Mirage Club Aqua Parc',
      description: 'Experience ultimate relaxation and fun at Aqua Mirage Club Aqua Parc, featuring luxury rooms, pools, and family-friendly activities.',
      images: [
        'https://images.trvl-media.com/lodging/11000000/10390000/10387200/10387148/2b504520.jpg?impolicy=resizecrop&rw=1200&ra=fit',
        'https://images.trvl-media.com/lodging/11000000/10390000/10387200/10387148/36586bda.jpg?impolicy=resizecrop&rw=1200&ra=fit',
        'https://images.trvl-media.com/lodging/11000000/10390000/10387200/10387148/1199e0d4.jpg?impolicy=resizecrop&rw=1200&ra=fit',
        'https://images.trvl-media.com/lodging/11000000/10390000/10387200/10387148/fda865d2.jpg?impolicy=resizecrop&rw=1200&ra=fit',
        'https://images.trvl-media.com/lodging/11000000/10390000/10387200/10387148/24b0574b.jpg?impolicy=resizecrop&rw=1200&ra=fit',
      ],
      link: 'https://www.expedia.co.uk/Marrakech-Hotels-Aqua-Mirage-Club-Aqua-Parc-All-Inclusive.h10387148.Hotel-Information',
      rating: 4.2,
      type: 'All-Inclusive Resort'
    },
    {
      name: 'The Levantine',
      description: 'Enjoy a unique blend of Moroccan culture and modern luxury at The Levantine, with stylish rooms and vibrant local experiences.',
      images: [
        'https://cf.bstatic.com/xdata/images/hotel/max1024x768/343760575.jpg?k=a682fdb3c8770c2ecf184cfb2f85371caff6735f1877ca3b0acf24622f4d2694&o=',
        'https://cf.bstatic.com/xdata/images/hotel/max1024x768/343760578.jpg?k=08c9253d817839dadf4b1fa49eff6dbe46ac94cfa2c3c57aa9299a10f67d46ee&o=',
        'https://cf.bstatic.com/xdata/images/hotel/max1024x768/343760584.jpg?k=5cbb735a2c6da7c78926cb7f2258f0750d0012b47a9fc704aba950c00e568ed6&o=',
        'https://cf.bstatic.com/xdata/images/hotel/max1024x768/343918960.jpg?k=fc2334c1ad0358e71a456288d4d5ebcdacb3f0f9a74bcc315c9669ac2f5f6ce1&o=',
        'https://cf.bstatic.com/xdata/images/hotel/max1024x768/502675519.jpg?k=e4097bec514760ec71bbd40e375fd983249fb6d5f086a592e1d832f0dbf6c7af&o=',
      ],
      link: 'https://thelevantine.com',
      rating: 4.6,
      type: 'Boutique Hotel'
    },
    {
      name: 'Fairmont Royal Palm Marrakech',
      description: 'Indulge in elegance at Fairmont Royal Palm Marrakech, surrounded by lush gardens, pristine golf courses, and exceptional service.',
      images: [
        'https://m.ahstatic.com/is/image/accorhotels/aja_p_6650-45:8by10?fmt=webp&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1.5&wid=943&hei=1178&qlt=80',
        'https://m.ahstatic.com/is/image/accorhotels/TEMP_ASSET_HCM_P_8538028:8by10?fmt=webp&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1.5&wid=943&hei=1178&qlt=80',
        'https://m.ahstatic.com/is/image/accorhotels/TEMP_ASSET_HCM_P_1225524:3by2?fmt=webp&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1.5&wid=335&hei=223&qlt=80',
        'https://m.ahstatic.com/is/image/accorhotels/met_p_a026-84:4by3?fmt=webp&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1.5&wid=335&hei=251&qlt=80',
        'https://m.ahstatic.com/is/image/accorhotels/TEMP_ASSET_HCM_P_2289055:4by3?fmt=webp&op_usm=1.75,0.3,2,0&resMode=sharp2&iccEmbed=true&icc=sRGB&dpr=on,1.5&wid=335&hei=251&qlt=80',
      ],
      link: 'https://www.fairmont.com/en/hotels/marrakech/fairmont-royal-palm-marrakech.html',
      rating: 4.8,
      type: 'Luxury Resort'
    },
  ];

  const nextImage = (hotelIndex) => {
    const hotel = hotels[hotelIndex];
    setCurrentImageIndexes(prev => ({
      ...prev,
      [hotelIndex]: ((prev[hotelIndex] || 0) + 1) % hotel.images.length
    }));
  };

  const prevImage = (hotelIndex) => {
    const hotel = hotels[hotelIndex];
    setCurrentImageIndexes(prev => ({
      ...prev,
      [hotelIndex]: ((prev[hotelIndex] || 0) - 1 + hotel.images.length) % hotel.images.length
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-green">
      {/* Custom Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        html, body {
         color: rgba(95, 111, 87, 0.8);
font-family: 'Cormorant Garamond, serif';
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
        
        .hotel-card {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
          overflow: hidden;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .hotel-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
        }
        
        .hero-gallery {
          position: relative;
          width: 100%;
          height: clamp(300px, 50vh, 400px);
          border-radius: 16px;
          overflow: hidden;
          margin-bottom: 1.5rem;
        }
        
        .hero-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .hero-image:hover {
          transform: scale(1.05);
        }
        
        .gallery-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(8px);
          border: none;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
        }
        
        .gallery-nav:hover {
          background: rgba(255, 255, 255, 1);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .gallery-nav-left {
          left: 15px;
        }
        
        .gallery-nav-right {
          right: 15px;
        }
        
        .thumbnail-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 12px;
          margin: 1.5rem 0;
        }
        
        .thumbnail {
          aspect-ratio: 4/3;
          border-radius: 12px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 3px solid transparent;
        }
        
        .thumbnail:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
        }
        
        .thumbnail.active {
          border-color:  rgba(95, 111, 87, 0.8);
          transform: scale(1.05);
        }
        
        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .thumbnail:hover img {
          transform: scale(1.1);
        }
        
        .rating-stars {
          display: flex;
          align-items: center;
          gap: 4px;
          margin: 8px 0;
        }
        
        .hotel-type {
          background: linear-gradient(135deg,  rgba(95, 111, 87, 0.8),  rgba(95, 111, 87, 0.8));
          color: white;
          padding: 6px 12px;
          border-radius: 20px;
          font-size: 0.875rem;
          font-weight: 600;
          display: inline-block;
          margin-bottom: 1rem;
        }
        
        .visit-button {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          padding: 12px 24px;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s ease;
          box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }
        .hover:text-gray{color: rgba(98, 95, 95, 1) }
        
        .visit-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(102, 126, 234, 0.6);
          text-decoration: none;
          color: white;
        }
       
        
        .text-green {
          color: rgba(95, 111, 87, 0.8);
        }
        .page-title {
          background: linear-gradient(135deg, rgba(95, 111, 87, 0.8),  rgba(95, 111, 87, 0.8));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          font-size: clamp(2.5rem, 6vw, 4rem);
          font-weight: 700;
          margin: 100px 0 60px 0;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        
        @media (max-width: 768px) {
          .thumbnail-grid {
            grid-template-columns: repeat(3, 1fr);
          }
          
          .gallery-nav {
            width: 40px;
            height: 40px;
          }
          
          .gallery-nav-left {
            left: 10px;
          }
          
          .gallery-nav-right {
            right: 10px;
          }
        }
        
        @media (max-width: 480px) {
          .thumbnail-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 8px;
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
            <Link to="/Venue" className="text-green hover:text-gray-500">Venue</Link>
            <Link to="/VillaCR" className="text-green hover:text-gray-500">Villas</Link>
            <Link to="/Hotels" className="text-green hover:text-gray-500">Hotels</Link>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="flex flex-col space-y-4 mt-2 md:hidden">
            <Link to="/" className="text-green hover:text-gray-500">Home</Link>
            <Link to="/Venue" className="text-green hover:text-gray-500">Venue</Link>
            <Link to="/VillaCR" className="text-green hover:text-gray-500">Villas</Link>
            <Link to="/Hotels" className="text-green hover:text-gray-500">Hotels</Link>
          </div>
        )}
      </div>
    </nav>

      {/* Page Title */}
         <div><h1 className="text-3xl mb-12 text-center text-green font-serif"></h1></div>

      <h1 className="page-title">
        Explore Marrakech Hotels
      </h1>

      {/* Hotels Container */}
      <div className="responsive-container" style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '80px' }}>
        <div className="space-y-16">
          {hotels.map((hotel, index) => {
            const currentImageIndex = currentImageIndexes[index] || 0;
            
            return (
              
              <div key={index} className="hotel-card">
                <div style={{ padding: 'clamp(1.5rem, 4vw, 3rem)' }}>
                  {/* Hotel Header */}
                  <div className="mb-6">
                    <div className="hotel-type">{hotel.type}</div>
                    <h2 style={{ 
                      fontSize: 'clamp(1.75rem, 4vw, 2.5rem)', 
                      fontWeight: '700', 
                      color: '#1f2937', 
                      marginBottom: '12px',
                      lineHeight: '1.2'
                    }}>
                      {hotel.name}
                    </h2>
                    
                    <div className="rating-stars">
                      <MapPin className="w-4 h-4 text-rose-500" />
                      <span className="text-gray-600 text-sm">Marrakech, Morocco</span>
                      <div className="flex ml-4">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(hotel.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                          />
                        ))}
                        <span className="ml-2 text-sm font-semibold text-gray-700">{hotel.rating}</span>
                      </div>
                    </div>
                  </div>

                  {/* Hero Gallery */}
                  <div className="hero-gallery">
                    <img
                      src={hotel.images[currentImageIndex]}
                      alt={`${hotel.name} - Image ${currentImageIndex + 1}`}
                      className="hero-image"
                    />
                    
                    <button
                      onClick={() => prevImage(index)}
                      className="gallery-nav gallery-nav-left"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-5 h-5 text-gray-700" />
                    </button>
                    
                    <button
                      onClick={() => nextImage(index)}
                      className="gallery-nav gallery-nav-right"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-5 h-5 text-gray-700" />
                    </button>

                    {/* Image counter */}
                    <div style={{
                      position: 'absolute',
                      bottom: '15px',
                      right: '15px',
                      background: 'rgba(0, 0, 0, 0.7)',
                      color: 'white',
                      padding: '4px 12px',
                      borderRadius: '20px',
                      fontSize: '0.875rem',
                      fontWeight: '500'
                    }}>
                      {currentImageIndex + 1} / {hotel.images.length}
                    </div>
                  </div>

                  {/* Thumbnail Grid */}
                  <div className="thumbnail-grid">
                    {hotel.images.map((image, imgIndex) => (
                      <div
                        key={imgIndex}
                        className={`thumbnail ${imgIndex === currentImageIndex ? 'active' : ''}`}
                        onClick={() => setCurrentImageIndexes(prev => ({ ...prev, [index]: imgIndex }))}
                      >
                        <img
                          src={image}
                          alt={`${hotel.name} thumbnail ${imgIndex + 1}`}
                        />
                      </div>
                    ))}
                  </div>

                  {/* Hotel Description */}
                  <p style={{ 
                    fontSize: '1.125rem', 
                    lineHeight: '1.7', 
                    color: '#4b5563',
                    margin: '24px 0',
                    fontStyle: 'italic'
                  }}>
                    {hotel.description}
                  </p>

                  {/* Visit Button */}
                  <div className="flex justify-center mt-8">
                    <a
                      href={hotel.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="visit-button"
                    >
                      <span>Visit Hotel Page</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default Hotels;