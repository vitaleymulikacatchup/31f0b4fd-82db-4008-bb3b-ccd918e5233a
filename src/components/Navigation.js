import React from 'react';
import { Calendar } from 'lucide-react';

function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center space-x-8 py-4">
          <a 
            href="#" 
            className="text-brand-blue font-medium hover:text-blue-700 transition-colors"
          >
            Населенню
          </a>
          <a 
            href="#" 
            className="flex items-center space-x-2 text-brand-red font-medium hover:text-red-700 transition-colors"
          >
            <Calendar className="w-5 h-5" />
            <span>Графіки відключень</span>
          </a>
          <a 
            href="#" 
            className="text-brand-yellow font-medium hover:text-yellow-600 transition-colors"
          >
            Підприємствам
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;