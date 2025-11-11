import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/contact', label: 'Contact' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-linear-to-b from-gray-900 via-gray-800 to-gray-900 text-white shadow-2xl z-40">
      <div className="p-6 h-full flex flex-col">
        <Link to="/" className="text-2xl font-bold text-yellow-400 block mb-10 hover:text-yellow-300 transition">
          Gordon Andy
        </Link>
        
        <nav className="space-y-2 flex-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path}
                to={item.path} 
                className={`block py-3 px-4 rounded-lg transition-all duration-300 ${
                  isActive 
                    ? 'bg-yellow-400 text-gray-900 font-semibold shadow-lg transform scale-105' 
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white hover:translate-x-2'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto space-y-4">
          <a 
            href="/Gordon_Andy_CV.pdf" 
            download 
            className="block w-full bg-yellow-400 text-gray-900 px-4 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition text-center shadow-lg"
          >
            Download CV
          </a>
          
          <div className="pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-400 text-center">
              © 2024 Gordon Andy
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

