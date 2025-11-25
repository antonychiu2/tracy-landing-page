import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onScrollToSignup: () => void;
}

export function Header({ onScrollToSignup }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-sm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className={`flex items-center gap-2 font-bold text-xl transition-colors ${
          isScrolled ? 'text-gray-900' : 'text-white'
        }`}>
          <div className="w-8 h-8 bg-blue-600 rounded-lg" />
          Tracy
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#features"
            className={`transition-colors ${
              isScrolled
                ? 'text-gray-600 hover:text-gray-900'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className={`transition-colors ${
              isScrolled
                ? 'text-gray-600 hover:text-gray-900'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            How it works
          </a>
          <button
            onClick={onScrollToSignup}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Sign up
          </button>
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className={`md:hidden p-2 rounded-lg transition-colors ${
            isScrolled ? 'hover:bg-gray-100' : 'hover:bg-gray-800'
          }`}
        >
          {isMobileMenuOpen ? (
            <X size={24} className={isScrolled ? 'text-gray-900' : 'text-white'} />
          ) : (
            <Menu size={24} className={isScrolled ? 'text-gray-900' : 'text-white'} />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-3">
          <a
            href="#features"
            className="block text-gray-600 hover:text-gray-900 transition-colors py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="block text-gray-600 hover:text-gray-900 transition-colors py-2"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            How it works
          </a>
          <button
            onClick={() => {
              onScrollToSignup();
              setIsMobileMenuOpen(false);
            }}
            className="w-full px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-colors"
          >
            Sign up
          </button>
        </nav>
      )}
    </header>
  );
}
