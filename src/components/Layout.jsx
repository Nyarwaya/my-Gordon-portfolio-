import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();

  const navItems = [
    { path: '/', name: 'Home', icon: '🏠' },
    { path: '/about', name: 'About', icon: '👨‍💻' },
    { path: '/skills', name: 'Skills', icon: '⚡' },
    { path: '/projects', name: 'Projects', icon: '💼' },
    { path: '/contact', name: 'Contact', icon: '📞' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      
      <div className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-linear-to-b from-blue-900 to-purple-900 text-white transition-all duration-300 fixed h-full`}>
        <div className="p-6">
          
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="mb-8 p-2 rounded-lg bg-white bg-opacity-10 hover:bg-opacity-20 transition"
          >
            {isSidebarOpen ? '←' : '→'}
          </button>

          <div className="flex items-center space-x-4 mb-8">
            <img 
              src="/hero.jpg" 
              alt="Gordon Andy"
              className="w-12 h-12 rounded-full border-2 border-white"
            />
            {isSidebarOpen && (
              <div>
                <h2 className="font-bold text-lg">Gordon Andy</h2>
                <p className="text-blue-200 text-sm">Student Developer</p>
              </div>
            )}
          </div>

          
          <nav className="space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 p-3 rounded-lg transition-all ${
                  location.pathname === item.path 
                    ? 'bg-blue-600 text-white shadow-lg' 
                    : 'hover:bg-blue-800 text-blue-100'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {isSidebarOpen && <span>{item.name}</span>}
              </Link>
            ))}
          </nav>

          
          {isSidebarOpen && (
            <div className="mt-8 pt-6 border-t border-blue-700">
              <div className="flex space-x-4 justify-center">
                {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
                  <a 
                    key={social}
                    href="#" 
                    className="text-blue-200 hover:text-white transition transform hover:scale-110"
                    title={social}
                  >
                    {social === 'GitHub' && '🐱'}
                    {social === 'LinkedIn' && '💼'}
                    {social === 'Twitter' && '🐦'}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      
      <div className={`flex-1 transition-all duration-300 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        {children}
      </div>
    </div>
  );
};

export default Layout;