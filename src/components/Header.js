import React from 'react';
import { Menu, Phone } from 'lucide-react';

function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button className="p-2">
              <Menu className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          {/* Logo */}
          <div className="flex items-center">
            <img 
              src="/images/logo.png" 
              alt="Запорізька обленерго" 
              className="h-10 w-auto"
            />
          </div>

          {/* Right side - Contact info */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2 text-sm">
              <Phone className="w-4 h-4 text-brand-blue" />
              <span className="text-gray-600">Передати показ</span>
              <span className="font-semibold">0-800-304-502</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-600">Call-center</span>
              <img src="/images/call-center.png" alt="Call center" className="h-8 w-8" />
            </div>
            <div className="flex space-x-1">
              <img src="/images/app1.png" alt="App 1" className="h-8 w-8" />
              <img src="/images/app2.png" alt="App 2" className="h-8 w-8" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;