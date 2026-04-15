import authorImage from '../img/lima/author_new.webp'

export default function Author() {
  return (
    <section className="py-16 lg:py-20 bg-[#0a0a0a]">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl lg:text-5xl font-bold text-white">Олексій Торбенко</h2>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              Олексій Торбенко створював цей всесвіт як відповідь на вічні питання про свідомість та призначення. 
              Книга писалася як спадок для дітей, як чиста магія, вільна від буденності. 
              І саме тому світи такі деталізовані і справжні.
            </p>
          </div>
          
          <div className="flex flex-col items-center">
            <div className="w-full max-w-sm rounded-lg overflow-hidden shadow-2xl">
              <img 
                src={authorImage}
                alt="Олексій Торбенко" 
                className="w-full h-auto object-cover"
              />
            </div>
            <p className="mt-6 text-xl font-semibold text-white">Олексій Торбенко</p>
          </div>
        </div>
      </div>
    </section>
  );
}