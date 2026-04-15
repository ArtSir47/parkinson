import Form from './form';
import CircleImage from '../img/parkinson/parkinson-kolo.webp';

export default function ProductCard() {

  return (
    <section className="w-full py-16 px-5 my-10" id="buy" style={{ backgroundImage: `url(${CircleImage})`, backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundAttachment: 'fixed', backgroundSize: 'cover' }}>
      <div className="max-w-4xl mx-auto bg-white rounded-2xl p-12 shadow-lg">
        
        {/* Основна інформація */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 mb-8 leading-tight">
            Закони Паркінсона<br />(Ювілейне видання)
          </h2>
          
          <div className="grid grid-cols-1 gap-3 bg-gray-100 p-4 rounded-xl sm:grid-cols-2 md:grid-cols-4">
            <div className="text-left border-b border-gray-300 pb-2">
              <span className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Формат</span>
              <span className="block text-sm text-gray-900 font-medium">Тверда обкладинка, дизайнерський папір</span>
            </div>
            <div className="text-left border-b border-gray-300 pb-2">
              <span className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Кількість сторінок</span>
              <span className="block text-sm text-gray-900 font-medium">432</span>
            </div>
            <div className="text-left border-b border-gray-300 pb-2">
              <span className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Статус</span>
              <span className="inline-block bg-yellow-100 text-yellow-800 px-2 py-1 rounded font-bold text-xs">Передзамовлення</span>
            </div>
            <div className="text-left border-b border-gray-300 pb-2">
              <span className="block text-xs font-bold text-gray-600 uppercase tracking-wider mb-1">Відправка</span>
              <span className="block text-sm text-gray-900 font-medium">протягом 14 днів</span>
            </div>
          </div>
        </div>

        {/* Лічильники передзамовлень */}
        <div className="grid grid-cols-1 gap-4 mb-8 sm:grid-cols-2">
          <div className="text-center p-5 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl text-white">
            <div className="text-4xl font-bold mb-1">1247</div>
            <div className="text-sm font-medium">Уже передзамовили читачів</div>
          </div>
          <div className="text-center p-5 bg-gradient-to-br from-pink-400 to-red-500 rounded-xl text-white">
            <div className="text-4xl font-bold mb-1">453</div>
            <div className="text-sm font-medium">Залишилось примірників</div>
          </div>
        </div>
      
        {/* Форма замовлення */}
        <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Оформлення передзамовлення</h3>
          <Form variant="light" />
      </div>
    </section>
  );
}
