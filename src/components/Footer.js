import React from 'react';
import { Phone, Mail, MapPin, Facebook, Send } from 'lucide-react';

function Footer() {
  return (
    <footer className="footer-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div>
            <h3 className="text-brand-blue text-lg font-semibold mb-4">Контакти</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <Phone className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Телефон: прийом показів (для побутових споживачів): (061)228-51-09, (061)702-05-50,</p>
                  <p>(098)168-01-01; (050)119-81-69; (093)170-28-35</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Адреса: вул. Славгарів, 14, м. Запоріжжя, 69035;</p>
                </div>
              </div>
              <div className="flex items-start space-x-2">
                <Mail className="w-4 h-4 mt-1 flex-shrink-0" />
                <p>e-mail: kanc@zoe.com.ua</p>
              </div>
            </div>
            <div className="mt-4">
              <a 
                href="#" 
                className="text-brand-blue hover:text-blue-300 text-sm underline"
              >
                Особистий кабінет замовника послуг комерційного обліку
              </a>
            </div>
          </div>

          {/* Mobile Apps */}
          <div className="text-center">
            <p className="text-sm mb-4">
              Споживачі можуть подати скаргу до АТ "Запоріжжяобленерго" щодо якості послуг через мобільний додаток "Енергетика Онлайн"
            </p>
            <div className="flex justify-center space-x-4 mb-6">
              <img src="/images/google-play.png" alt="Google Play" className="h-10" />
              <img src="/images/app-store.png" alt="App Store" className="h-10" />
            </div>
            <div className="flex justify-center space-x-2 mb-4">
              <img src="/images/app-icon-1.png" alt="App 1" className="w-12 h-12" />
              <img src="/images/app-icon-2.png" alt="App 2" className="w-12 h-12" />
              <img src="/images/app-icon-3.png" alt="App 3" className="w-12 h-12" />
              <img src="/images/app-icon-4.png" alt="App 4" className="w-12 h-12" />
              <img src="/images/app-icon-5.png" alt="App 5" className="w-12 h-12" />
            </div>
            <div className="flex justify-center">
              <img src="/images/qr-code.png" alt="QR Code" className="w-24 h-24" />
            </div>
          </div>

          {/* Anti-corruption */}
          <div>
            <h3 className="text-brand-blue text-lg font-semibold mb-4">Антикорупційна Діяльність</h3>
            <div className="text-sm space-y-2">
              <p>Шановні споживачі!</p>
              <p>В АТ "Запоріжжяобленерго" працює Лінія довіри з питань запобігання та протидії корупції</p>
              <div className="mt-4">
                <p className="text-brand-blue font-semibold">ТЕЛЕФОН: (050) 322-64-26</p>
                <p className="text-brand-blue">
                  E-mail: <a href="mailto:stopcorrupt@zoe.com.ua" className="underline">stopcorrupt@zoe.com.ua</a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-600 mt-8 pt-8">
          <div className="text-center">
            <a 
              href="#" 
              className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded-md transition-colors mb-4"
            >
              <Facebook className="w-5 h-5" />
              <span>слідкуйте за нами на facebook</span>
            </a>
            <div className="flex items-center justify-center space-x-2">
              <span className="text-sm">Передати покази:</span>
              <Send className="w-4 h-4 text-brand-blue" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;