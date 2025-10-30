import React from 'react';
import { Calendar, ArrowRight } from 'lucide-react';

function NewsSection() {
  const latestNews = [
    {
      id: 1,
      title: 'ГПВ ПО ЗАПОРІЗЬКІЙ ОБЛАСТІ СКАСОВАНО',
      date: '30 жовтня 2025',
      content: 'За командою НЕК «Укренерго» графік погодинних відключень на 30 жовтня по Запорізькій області нарази скасовано.',
      isImportant: true
    }
  ];

  const currentNews = [
    {
      id: 1,
      title: 'Реєстр електропостачальників',
      content: 'Реєстр електропостачальників, які приєдналися до умов публічного договору електропостачальника про надання послуг з роздрібної електроенергії.',
      link: 'Читати далі'
    },
    {
      id: 2,
      title: 'Перелік типів лічильників, рекомендованих до встановлення ПАТ «Запоріжжяобленерго», та їх технічні характеристики',
      content: 'У відповідності до вимог Кодексу комерційного обліку електричної енергії, затвердженого Постановою НКРЕ від 14.03.2018 № ...',
      link: 'Читати далі'
    },
    {
      id: 3,
      title: 'До уваги споживачів за об\'єктами, розташованими на територіях, де ведуться бойові дії, або тимчасово окупованих російською федерацією',
      content: 'З 24.02.2022 проти України здійснюється військова агресія російської федерації, у зв\'язку з чим 24.02.2022 Указом ...',
      link: 'Читати далі'
    },
    {
      id: 4,
      title: 'ПАТ «Запоріжжяобленерго» інформує щодо розгляду звернень (листів) споживачів (заявників) з метою врегулювання договірних відносин в період дії правового режиму воєнного стану',
      content: 'З 24.02.2022 проти України здійснюється військова агресія російської федерації, у зв\'язку з чим 24.02.2022 Указом ...',
      link: 'Читати далі'
    }
  ];

  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Latest News */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Calendar className="w-5 h-5 text-gray-500" />
              <h2 className="text-lg font-semibold text-gray-700">ОСТАННІ НОВИНИ</h2>
            </div>
            
            {latestNews.map(news => (
              <div key={news.id} className="news-card">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <img 
                      src="/images/news-icon.png" 
                      alt="News" 
                      className="w-16 h-16"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-500">{news.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {news.title}
                    </h3>
                    {news.isImportant && (
                      <div className="bg-red-100 border-l-4 border-red-500 p-3 mb-3">
                        <p className="text-red-700 font-medium">ОНОВЛЕНО!</p>
                        <p className="text-red-600 text-sm">Скасовано графік погодинних відключень</p>
                      </div>
                    )}
                    <p className="text-gray-600 text-sm mb-3">{news.content}</p>
                    <p className="text-xs text-gray-500">
                      УВАГА! Ситуація в Об'єднаній енергосистемі динамічно змінюється. У випадку ускладнення ми обов'язково повідомимо. Слідкуйте за нашими інформаційними ресурсами.
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Current News */}
          <div>
            <div className="flex items-center space-x-2 mb-6">
              <Calendar className="w-5 h-5 text-gray-500" />
              <h2 className="text-lg font-semibold text-gray-700">АКТУАЛЬНІ НОВИНИ</h2>
            </div>
            
            <div className="space-y-4">
              {currentNews.map(news => (
                <div key={news.id} className="news-card">
                  <h3 className="text-base font-semibold text-gray-900 mb-2">
                    {news.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3">{news.content}</p>
                  <a 
                    href="#" 
                    className="inline-flex items-center space-x-1 text-brand-blue hover:text-blue-700 text-sm font-medium"
                  >
                    <span>{news.link}</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-center mt-8">
          <button className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-md transition-colors">
            Переглянути всі новини
          </button>
        </div>
      </div>
    </section>
  );
}

export default NewsSection;