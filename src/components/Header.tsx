import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSignUpClick = () => {
    setIsMobileMenuOpen(false);
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
      signupForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-sm shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png" alt="Mobb" className="h-8" />
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a
            href="#learn-section"
            className="text-gray-300 hover:text-white transition-colors"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-gray-300 hover:text-white transition-colors"
          >
            How it works
          </a>
          <button
            onClick={handleSignUpClick}
            className="px-6 py-2 bg-white hover:bg-gray-100 text-gray-900 font-semibold rounded-lg transition-colors"
          >
            Sign up
          </button>
        </nav>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg transition-colors hover:bg-white/10"
        >
          {isMobileMenuOpen ? (
            <X size={24} className="text-white" />
          ) : (
            <Menu size={24} className="text-white" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 px-4 py-4 space-y-3">
          <a
            href="#learn-section"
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
            onClick={handleSignUpClick}
            className="w-full px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-lg transition-colors"
          >
            Sign up
          </button>
        </nav>
      )}
    </header>
  );
}
