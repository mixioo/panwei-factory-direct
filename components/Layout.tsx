
import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Home, Factory, Package, MessageSquare, ShieldCheck, User, Menu, X } from 'lucide-react';
import { getWhatsAppLink } from '../constants';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Factories', path: '/factories', icon: Factory },
    { label: 'Products', path: '/products', icon: Package },
    { label: 'PANWEI Official', path: '/panwei', icon: ShieldCheck },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navbar */}
      <header className="bg-blue-800 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="font-bold text-xl tracking-tight">PANWEI <span className="text-yellow-400">FACTORY</span></span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${isActive(item.path) ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-slate-100'}`}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/admin" className="p-2 bg-blue-700 rounded-full hover:bg-blue-600">
              <User className="w-5 h-5" />
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 bg-blue-900/95 z-40 pt-20 flex flex-col items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setIsMenuOpen(false)}
              className="text-white text-xl font-semibold flex items-center gap-3"
            >
              <item.icon className="w-6 h-6 text-yellow-400" />
              {item.label}
            </Link>
          ))}
          <Link
            to="/admin"
            onClick={() => setIsMenuOpen(false)}
            className="text-white text-xl font-semibold flex items-center gap-3"
          >
            <User className="w-6 h-6 text-yellow-400" />
            Admin Login
          </Link>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white font-bold text-lg mb-4">PANWEI Factory Direct</h3>
            <p className="text-sm leading-relaxed">
              Bridging the gap between Nigerian security installers and global manufacturing powerhouses. Verified, Direct, and Reliable.
            </p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/factories" className="hover:text-yellow-400">Verified Factories</Link></li>
              <li><Link to="/products" className="hover:text-yellow-400">All Products</Link></li>
              <li><Link to="/panwei" className="hover:text-yellow-400">PANWEI Official</Link></li>
              <li><Link to="/inquiry" className="hover:text-yellow-400">Bulk Inquiry</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Contact Support</h4>
            <p className="text-sm">Lagos, Nigeria</p>
            <p className="text-sm">support@panwei-factory.com</p>
            <div className="mt-4">
              <a
                href={getWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-green-700"
              >
                <MessageSquare className="w-4 h-4" />
                Live Chat Support
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
          &copy; {new Date().getFullYear()} PANWEI Group. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
