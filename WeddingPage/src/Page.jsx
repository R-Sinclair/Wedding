import 'tailwindcss';
import { toast } from "react-toastify";
import { Link } from 'react-router-dom';
import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Heart, Calendar, MapPin, Mail, Phone, Camera, Users, Gift ,Menu,X} from 'lucide-react';

const WeddingWebsite = () => {
  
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
  const [isOpen, setIsOpen] = useState(false);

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
      const response = await axios.post(`https://check.yourinvited.info/Wedding/AddUsers`, data);
      if (response.status === 200 || response.status === 201) {
        toast.success("Information sent successfully!");
          const emailData = {
        toEmail: emailRef.current.value,
        subject: "Inaya & Reuben Wedding",
        guests: guestsRef.current.value,
        name: nameRef.current.value,
        diet: dietRef.current.value
      };
if (attendingRef.current.value === "yes"){
      axios.post('https://check.yourinvited.info/email/send', emailData);
      }else {axios.post('https://check.yourinvited.info/email/noSend', emailData);}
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

  const airlines = [
{ name: 'Royal Air Maroc', details: 'Direct flights from London Heathrow, Gatwick, and Stansted to Marrakesh.', link: 'https://www.royalairmaroc.com/en/flights-to-morocco?utm_source=chatgpt.com' },
{ name: 'British Airways', details: 'Flights from London Gatwick to Marrakesh.', link: 'https://www.britishairways.com/content/flights/morocco?utm_source=chatgpt.com' },
{ name: 'EasyJet', details: 'Budget-friendly flights from London Gatwick, Manchester, and Liverpool to Marrakesh.', link: 'https://www.easyjet.com/en/cheap-flights/morocco?utm_source=chatgpt.com' },
{ name: 'Jet2', details: 'Seasonal flights from regional UK airports to Marrakesh.', link: 'https://www.thescottishsun.co.uk/travel/14288692/jet2-new-winter-sun-routes-regional-uk-airports/?utm_source=chatgpt.com' },
{ name: 'Ryanair', details: 'Low-cost flights from London Stansted to Marrakesh.', link: 'https://www.thesun.co.uk/travel/33476551/new-uk-flights-african-city/?utm_source=chatgpt.com' },
];


const bookingSites = [
{ name: 'Skyscanner', link: 'https://www.skyscanner.net/flights-to/ma/cheap-flights-to-morocco.html?utm_source=chatgpt.com' },
{ name: 'Expedia', link: 'https://www.expedia.com/Destinations-In-Morocco.d122.Flight-Destinations?utm_source=chatgpt.com' },
{ name: 'Google Flights', link: 'https://www.google.com/travel/flights/region/flights-to-morocco.html?utm_source=chatgpt.com' },
{ name: 'Momondo', link: 'https://www.momondo.com/flights/morocco?utm_source=chatgpt.com' },
{ name: 'Booking.com', link: 'https://www.booking.com/flights/route/to-country/gb/ma.en-gb.html?utm_source=chatgpt.com' },
];


const airports = [
'London Gatwick (LGW) – Marrakesh, Agadir, Rabat',
'London Heathrow (LHR) – Casablanca',
'London Stansted (STN) – Casablanca',
'Manchester (MAN) – Marrakesh, Agadir',
'Bristol (BRS) – Agadir',
'Leeds Bradford (LBA) – Marrakesh',
];
  return (
    <div className="min-h-screen ">
  

      {/* Custom Styles */}
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        html, body {
         font-family: 'Cormorant Garamond, serif';
         color: #5f6f57cc;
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
          background: linear-gradient(135deg, #ffffffff, #ffffffff);
          background-attachment: fixed;
          background-size: cover;
        }
        
        .bg-gradient-rose {
          background: linear-gradient(135deg, #ffffffff, #ffffffff);
          background-attachment: fixed;
          background-size: cover;
        }
        
        .bg-rose-600 {
          background-color:rgba(95, 111, 87, 0.8);
        }
        
        .bg-rose-700 {rgba(95, 111, 87, 0.8);
        }
         .bg-green {
          background-color: rgba(95, 111, 87, 0.8);
        }
        
        .text-rose-600 {
          color: rgba(95, 111, 87, 0.8);
        }
        
        .text-rose-500 {
          color: rgba(95, 111, 87, 0.8);
        }
         .text-gray-500 {
          color: #b7b7b7ff;
        }
          .text-green {
          color: rgba(95, 111, 87, 0.8);
        }
        .hover-bg-green{
        color: rgba(107, 230, 50, 0.8)
        }
         .border-green {
          border-color:  rgba(95, 111, 87, 0.8)
        }
        hover-bg-white
        
        .border-rose-400 {
          border-color: rgba(95, 111, 87, 0.8)
        }
        
        .text-gray-800{color: rgba(95, 111, 87, 0.8)}

        .ring-rose-500 {
          --tw-ring-color: rgba(95, 111, 87, 0.8)
        }
        
        .hover-text-rose-600:hover {
          color: rgba(159, 189, 144, 0.8);
        }
        
        .hover-bg-rose-700:hover {
          background-color:rgba(159, 189, 144, 0.8);
        }
        .hover:text-gray-500
        {
        color: rgba(96, 232, 28, 0.8)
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
            <a href="#home" className="text-green hover:text-gray-500">Home</a>
            <a href="#Events" className="text-green hover:text-gray-500">Events</a>
            <a href="#Details" className="text-green hover:text-gray-500">Details</a>
            <a href="#Flights" className="text-green hover:text-gray-500">Flights</a>
            <a href="#rsvp" className="text-green hover:text-gray-500">RSVP</a>
            <Link to="/Venue" className="text-green hover:text-gray-500">Venue</Link>
            <Link to="/VillaCR" className="text-green hover:text-gray-500">Villas</Link>
            <Link to="/Hotels" className="text-green hover:text-gray-500">Hotels</Link>
          </div>
        </div>

        {/* Mobile dropdown */}
        {isOpen && (
          <div className="flex flex-col space-y-4 mt-2 md:hidden">
            <a href="#home" className="text-green hover:text-gray-500">Home</a>
            <a href="#Events" className="text-green hover:text-gray-500">Events</a>
            <a href="#Details" className="text-green hover:text-gray-500">Details</a>
            <a href="#Flights" className="text-green hover:text-gray-500">Flights</a>
            <a href="#rsvp" className="text-green hover:text-gray-500">RSVP</a>
            <Link to="/Venue" className="text-green hover:text-gray-500">Venue</Link>
            <Link to="/VillaCR" className="text-green hover:text-gray-500">Villas</Link>
            <Link to="/Hotels" className="text-green hover:text-gray-500">Hotels</Link>
          </div>
        )}
      </div>
    </nav>
      {/* Hero Section */}
      <section 
  id="home" 
  className="hero-section relative bg-gradient-dark green h-screen flex items-center justify-center text-center"
  style={{
    backgroundImage: `url('https://www.cvvillas.com/dynamic-images/29000-29999/29575/29575_c=(0,0,7952,5303)_w=1366_h=911.webp?v=202405071552')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="absolute inset-0 bg-gradient-to-b from-stone-600/75 via-stone-600/65 to-stone-600/80 z-0" style={{
  background: 'linear-gradient(to bottom, rgba(39, 63, 27, 0.75), rgba(95, 111, 87, 0.65), rgba(95, 111, 87, 0.8))'
}}></div>

  {/* Hero content */}
  <div className="hero-content relative z-10 px-">
    <h1 className="hero-title lavishly  text-white text-xl md:text-9xl mb-6 fade-in-1"style={{ fontSize: "clamp(4rem, 10vw, 12rem)" }}>
      Inaya & Reuben
    </h1>
    <p className="hero-subtitle text-gray-100 text-lg md:text-xl mb-10 fade-in-2 max-w-3xl mx-auto">
      
    </p>
    <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-10 text-gray-200 fade-in-2">
      <div className="flex items-center">
        <Calendar className="w-5 h-5 mr-2 text-gray-100" />
        <span>April 11th, 2026</span>
      </div>
      <div className="flex items-center">
        <MapPin className="w-5 h-5 mr-2 text-gray-100" />
        <span>Marrakesh, Morocco</span>
      </div>
    </div>
  </div>

  
</section>

  {/* Events Section */}
<section id="Events" className="section-spacing bg-white">
  <div className="responsive-container">
    <h2 className="section-title font-serif text-center text-green mb-16">Events</h2>
    <div className="max-w-4xl mx-auto">
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-green"></div>
        
        {/* Timeline Events */}
        <div className="space-y-12">

          {/* Event 1 - Friday 10th */}
          <div className="relative flex items-center md:justify-center">
            <div className="flex items-center w-full md:w-auto">
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-3 h-3 bg-green border-4 border-white rounded-full shadow-lg z-10"></div>
              
              {/* Content */}
              <div className="ml-12 md:ml-0 md:flex md:items-center md:w-full">
                <div className="md:w-1/2 md:pr-8 md:text-right">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-green font-semibold text-sm uppercase tracking-wide">Day 1</span>
                      <span className="text-green text-sm">Friday 10th</span>
                    </div>
                    <h3 className="font-serif text-xl text-green mb-2">Welcome & Mehndi</h3>
                    <p className="text-green leading-relaxed">
                      <strong>3pm</strong> – Check in and arrival<br/>
                      <strong>6pm</strong> – Welcome dinner at the wedding villa<br/>
                      <strong>8:30pm</strong> – Girls night / Mehndi<br/><br/>
                      <em>Dress code:</em> Smart casual for men; colorful dresses, kaftans, or traditional South Asian Mehndi outfits for women. You’re welcome to wear whatever feels comfortable and festive.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8 mt-4 md:mt-0">
                  <img 
                   
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Event 2 - Saturday 11th */}
          <div className="relative flex items-center md:justify-center">
            <div className="flex items-center w-full md:w-auto">
              <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-3 h-3 bg-green border-4 border-white rounded-full shadow-lg z-10"></div>
              <div className="ml-12 md:ml-0 md:flex md:items-center md:w-full">
                <div className="md:w-1/2 md:pr-8 order-2 md:order-1">
                  <img 
                  
                  />
                </div>
                <div className="md:w-1/2 md:pl-8 order-1 md:order-2">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-green font-semibold text-sm uppercase tracking-wide">Day 2</span>
                      <span className="text-green text-sm">Saturday 11th</span>
                    </div>
                    <h3 className="font-serif text-xl text-green mb-2">The Wedding</h3>
                    <p className="text-green leading-relaxed">
                      <strong>5pm</strong> – Wedding guest arrival<br/><br/>
                      <em>Dress code:</em> Formal & colorful!<br/>
                     Think floor-length dresses, suits, or South Asian outfits in bright, bold, or pastel Moroccan-inspired shades. The more vibrant, the better!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Event 3 - Sunday 12th */}
          <div className="relative flex items-center md:justify-center">
            <div className="flex items-center w-full md:w-auto">
              <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-3 h-3 bg-green border-4 border-white rounded-full shadow-lg z-10"></div>
              <div className="ml-12 md:ml-0 md:flex md:items-center md:w-full">
                <div className="md:w-1/2 md:pr-8 md:text-right">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-green font-semibold text-sm uppercase tracking-wide">Day 3</span>
                      <span className="text-green text-sm">Sunday 12th</span>
                    </div>
                    <h3 className="font-serif text-xl text-green mb-2">Relax & Activities</h3>
                    <p className="text-green leading-relaxed">
                      <strong>1pm</strong> – Snacks & tea at main villa<br/>
                      <strong>2:30pm</strong> – Optional activities (NAR complex / Hammam treatments)<br/><br/>
                      <em>Dress code:</em> Comfortable / active wear.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 md:pl-8 mt-4 md:mt-0">
                  <img 
                   
                   
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Event 4 - Monday 13th */}
          <div className="relative flex items-center md:justify-center">
            <div className="flex items-center w-full md:w-auto">
              <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-3 h-3 bg-green border-4 border-white rounded-full shadow-lg z-10"></div>
              <div className="ml-12 md:ml-0 md:flex md:items-center md:w-full">
                <div className="md:w-1/2 md:pr-8 order-2 md:order-1">
                  <img 
                 
                  />
                </div>
                <div className="md:w-1/2 md:pl-8 order-1 md:order-2">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-green font-semibold text-sm uppercase tracking-wide">Day 4</span>
                      <span className="text-green text-sm">Monday 13th</span>
                    </div>
                    <h3 className="font-serif text-xl text-green mb-2">Farewell</h3>
                    <p className="text-green leading-relaxed">
                      <strong>Check-out</strong> for all villas<br/>
                        Wishing everyone safe travels and heartfelt thanks for joining our celebration.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  </div>
</section>


      {/* Wedding Details Section */}
   <section id = "Details"
  className="relative section-spacing"
  style={{
    backgroundImage: `url('https://youshouldgohere.com/wp-content/uploads/2019/02/IMG_4434.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Gradient overlay for subtle dark contrast */}
 <div className="absolute inset-0 bg-gradient-to-b from-stone-600/75 via-stone-600/65 to-stone-600/80 z-0" style={{
  background: 'linear-gradient(to bottom, rgba(39, 63, 27, 0.75), rgba(95, 111, 87, 0.65), rgba(95, 111, 87, 0.8))'
}}></div>

  {/* Content sits above the overlay */}
  <div className="relative z-10 responsive-container">
    <h2 className="section-title font-serif text-center text-white mb-16">
      Wedding Details
    </h2>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto">
            <div className="card">
              <h3 className="section-subtitle font-serif text-gray-800 mb-6 flex items-center">
                <Calendar className="w-6 h-6 mr-3" />
                Trip Details
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Date & Time</h4>
                  <p className="text-gray-800">Friday, April 10th - Monday, April 13th, 2026</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Location</h4>
                 <p> Marrakesh, Morocco</p>
                </div>
               
              </div>
            </div>
            <div className="card">
              <h3 className="section-subtitle font-serif text-gray-800 mb-6 flex items-center">
                <Users className="w-6 h-6 mr-3" />
                Reception
              </h3>
              <div className="space-y-4">
              <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Date</h4>
                  <p className="text-gray-800">Saturday 11th April 2026</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Time</h4>
                  <p className="text-gray-800">5:00 PM - 12:00 AM</p>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Dinner & Celebration</h4>
                  <p className="text-gray-800">A wonderous feast followed by a celebration of music under the stars</p>
                </div>
                 <div>
                  <h4 className="font-semibold text-gray-800 text-lg">Venue Location</h4>
                  <a href="https://maps.app.goo.gl/4HywUHjWtskLgMMY9" className="text-green hover:text-gray-500 transition-colors"><u>Palais freedom</u></a>
                </div>
              </div>
            </div>
          </div>
        
            </div>
      </section>

      {/* flights Section */}
        <div><h1 className="text-2xl mb-10 text-center text-green font-serif"></h1></div>
      <section id="Flights">
  <div>
    <h1 className="text-2xl mb-10 text-center text-green font-serif">
      Flights to Morocco
    </h1>
  </div>

  <div className="relative p-8 max-w-4xl mx-auto bg-white">
    {/* Vertical line for desktop */}
    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-green"></div>

    {/* Horizontal line for mobile */}
<div className="block md:hidden absolute top-[55%] left-1/2 transform -translate-x-1/2 w-[80%] h-0.5 bg-green"></div>


    <div className="grid md:grid-cols-2 gap-8">
      {/* Airlines - left side */}
      <div className="md:text-right">
        <h2 className="text-lg mb-3 text-green font-semibold">Airlines</h2>
        <ul className="space-y-2">
          {airlines.map((airline, idx) => (
            <li key={idx} className="text-green">
              <a
                href={airline.link}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-500 transition-colors"
              >
                {airline.name}
              </a>
              <span className="text-sm text-gray-500"> - {airline.details}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Booking Sites - right side */}
      <div className="md:text-left">
              <div><h1 className="text-2xl mb-10 text-center text-green font-serif"></h1></div>

        <h2 className="text-lg mb-3 text-green font-semibold">Booking Websites</h2>
        <ul className="space-y-2">
          {bookingSites.map((site, idx) => (
            <li key={idx}>
              <a
                href={site.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-green underline hover:text-gray-500 transition-colors"
              >
                {site.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
</section>

   <div><h1 className="text-2xl mb-10 text-center text-green font-serif"></h1></div>

      {/* RSVP Section */}
     <section
  id="rsvp"
  className="relative section-spacing bg-gradient-pink"
  style={{
    backgroundImage: `url('https://res.cloudinary.com/enchanting/q_70,f_auto,c_fill,g_face/enchanting-web/2023/09/Kasbah-du-Toubkal-Imlil-in-the-Atlas-Mountains-Morocco.jpg')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* Gradient overlay for subtle dark contrast */}
  <div className="absolute inset-0 bg-gradient-to-b from-stone-600/75 via-stone-600/65 to-stone-600/80 z-0" style={{
  background: 'linear-gradient(to bottom, rgba(39, 63, 27, 0.75), rgba(95, 111, 87, 0.65), rgba(95, 111, 87, 0.8))'
}}></div>

  {/* Content (always above overlay) */}
  <div className="relative z-10 responsive-container">
    <h2 className="section-title font-serif text-center text-white mb-16">
      RSVP
    </h2>
          <div className="form-container">
            <div className="card">
              <p className="text-center text-green mb-8">
                We can't wait to celebrate with you! Please let us know if you'll be joining us by November 1st, 2025.
              </p>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-green font-medium mb-2">Full Name *</label>
                    <input
                      ref={nameRef}
                      type="text"
                      required
                      className="form-input border border-green rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-green font-medium mb-2">Email *</label>
                    <input
                      ref={emailRef}
                      type="email"
                      required
                      className="form-input border border-green rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-green font-medium mb-2">Will you be attending? *</label>
                  <select
                    ref={attendingRef}
                    required
                    className="form-select border border-green rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                  >
                    <option value="">Please select</option>
                    <option value="yes">Yes, I'll be there!</option>
                    <option value="no">Sorry, I can't make it</option>
                  </select>
                </div>
                <div>
                  <label className="block text-green font-medium mb-2">Number of Guests</label>
                  <textarea
                    ref={guestsRef}
                    rows = "3"
                    className="form-select border border-green rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-green font-medium mb-2">Dietary Restrictions</label>
                  <textarea
                    ref={dietRef}
                    rows="3"
                    className="form-textarea border border-green rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    placeholder="Please let us know about any dietary restrictions or allergies..."
                  />
                </div>
                <div>
                  <label className="block text-green font-medium mb-2">Message to the Couple</label>
                  <textarea
                    ref={messageRef}
                    rows="4"
                    className="form-textarea border border-green rounded-lg focus:outline-none focus:ring-2 ring-rose-500 focus:border-transparent"
                    placeholder="Share a message, memory, or well wishes..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-green text-white py-3 px-6 rounded-lg hover-bg-white transition-colors hover:text-gray-500 font-medium text-lg"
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