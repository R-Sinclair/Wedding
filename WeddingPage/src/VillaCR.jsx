import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import React, {useState, useRef } from "react";
import { Menu, X } from "lucide-react"; // ✅ add this import for Heart icon

function VillaCR() {
  const usernameRef = useRef();
  const passwordRef = useRef();
  const navigate = useNavigate();
const [isOpen, setIsOpen] = useState(false); 
  const handleSubmit = (e) => {
    e.preventDefault();

    const username = usernameRef.current.value.trim();
    const password = passwordRef.current.value.trim();

    if ((username === "Villa2" || username === "villa2") && password === "password") {
      setTimeout(() => navigate("/Villa2"), 1000);
    } else if ((username === "Villa3" || username === "villa3") && password === "password") {
      setTimeout(() => navigate("/Villa3"), 1000);
    } else if ((username === "Villa4" || username === "villa4") && password === "password") {
      setTimeout(() => navigate("/Villa4"), 1000);
    } else {
      toast.warning("Invalid username or password");
    }
  };

  return (
    <div>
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
    


      {/* Login Form */}
      <div style={styles.container}>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.heading}>Login</h2>
          <div style={styles.field}>
            <label htmlFor="text" style={styles.label}>
              Username:
            </label>
            <input
              type="text"
              id="text"
              ref={usernameRef}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.field}>
            <label htmlFor="password" style={styles.label}>
              Password:
            </label>
            <input
              type="password"
              id="password"
              ref={passwordRef}
              required
              style={styles.input}
            />
          </div>
          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

// Inline styles (can be replaced with Tailwind classes)
const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f9f9f9",
  },
  form: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "8px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    width: "300px",
  },
  heading: {
    marginBottom: "1rem",
    textAlign: "center",
  },
  field: {
    marginBottom: "1rem",
  },
  label: {
    display: "block",
    marginBottom: "0.5rem",
  },
  input: {
    width: "100%",
    padding: "0.5rem",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "0.75rem",
    backgroundColor: "rgba(95, 111, 87, 0.8)",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
};

export default VillaCR;
