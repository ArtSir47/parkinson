import { Link } from 'react-router-dom'
import HeaderPage from './parts/header-page'
import Footer from './parts/footer'

function CongratulationPage() {
  return (
    <>
      <HeaderPage />
      <section className="py-40 bg-black">
        <div className="container max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h1 className="text-4xl font-bold mb-6">Вітаємо! 🎉</h1>
            <p className="text-xl text-gray-400 mb-8">
              Ваше замовлення успішно оплачено. Книга у дорозі до вас!
            </p>
          </div>

          {/* Delivery Information */}
          <div className="bg-slate-900 rounded-lg p-8 mb-12 border border-slate-700">
            <h2 className="text-2xl font-bold mb-6 text-blue-400">📦 Доставка на Нову Пошту</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Delivery Process */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-blue-300">Процес доставки:</h3>
                <ol className="space-y-3">
                  <li className="flex items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-700 text-white text-sm mr-3 flex-shrink-0">1</span>
                    <span>Книга буде упакована та здана в Нову Пошту протягом 2-3 днів</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-700 text-white text-sm mr-3 flex-shrink-0">2</span>
                    <span>Ви отримаєте SMS та email з номером ТТН (відслідковувати посилку)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-700 text-white text-sm mr-3 flex-shrink-0">3</span>
                    <span>Доставка по Україні займає 1-7 днів залежно від міста</span>
                  </li>
                  <li className="flex items-start">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-blue-700 text-white text-sm mr-3 flex-shrink-0">4</span>
                    <span>Проверте статус на сайті новапошта.ua за номером ТТН</span>
                  </li>
                </ol>
              </div>

              {/* Important Info */}
              <div>
                <h3 className="text-lg font-semibold mb-4 text-blue-300">Важливо знати:</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 flex-shrink-0">✓</span>
                    <span><strong>Сплата за доставку:</strong> Отримувач (ви) платите за доставку при отриманні</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 flex-shrink-0">✓</span>
                    <span><strong>Стійність:</strong> Орієнтовна вартість доставки 30-100 грн залежно від міста</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 flex-shrink-0">✓</span>
                    <span><strong>Контакт:</strong> Перевірте коректність номера телефону у своєму замовленні</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-3 flex-shrink-0">✓</span>
                    <span><strong>Питання:</strong> Якщо виникнуть питання, напишіть нам на email</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Tracking Link */}
            <div className="mt-8 p-4 bg-slate-800 rounded border border-slate-700">
              <p className="text-sm text-gray-400 mb-3">Номер квитанції та посилання для відслідковування отримаєте по email та SMS</p>
              <a 
                href="https://novaposhta.ua/tracking" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block bg-blue-700 text-white px-6 py-2 rounded font-semibold hover:bg-blue-800 transition"
              >
                Перейти на Нову Пошту для відслідковування →
              </a>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-slate-900 rounded-lg p-8 text-center border border-slate-700">
            <h3 className="text-xl font-bold mb-4">Виникли питання?</h3>
            <p className="text-gray-400 mb-4">Напишіть нам на email або слідкуйте за новинами в соціальних мережах</p>
            <div className="flex justify-center gap-4 flex-wrap">
              <a href="mailto:contact@stalevi-book.com" className="bg-blue-700 text-white px-6 py-2 rounded font-semibold hover:bg-blue-800 transition">
                📧 contact@stalevi-book.com
              </a>
            </div>
          </div>

          {/* Return to home */}
          <div className="text-center mt-12">
            <p className="text-lg mb-4">
              Повернутися на <Link to="/" className="text-blue-400 font-semibold hover:underline">Головну</Link>
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default CongratulationPage
