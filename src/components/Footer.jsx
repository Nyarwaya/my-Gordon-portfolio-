const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-lg mb-4">
          &copy; 2024 Gordon Andy. All rights reserved.
        </p>
        <p className="text-gray-400">
          High School Student & Aspiring Software Developer
        </p>
        
        <div className="flex justify-center space-x-6 mt-6">
          <a href="#" className="text-gray-400 hover:text-white transition">GitHub</a>
          <a href="#" className="text-gray-400 hover:text-white transition">LinkedIn</a>
          <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;