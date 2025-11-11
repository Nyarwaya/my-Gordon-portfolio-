import { FaInstagram, FaFacebook, FaEnvelope } from 'react-icons/fa';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md fixed top-0 z-50 left-64 right-0">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-end items-center h-16">
          <div className="flex items-center space-x-6">
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-pink-600 hover:text-pink-700 transition text-xl"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-700 transition text-xl"
              aria-label="Facebook"
            >
              <FaFacebook />
            </a>
            <a 
              href="mailto:your.email@example.com" 
              className="text-gray-700 hover:text-blue-600 transition text-xl"
              aria-label="Email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;