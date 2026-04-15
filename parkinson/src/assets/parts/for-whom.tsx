import Icon1 from "../img/lima/icon-1.webp"
import Icon2 from "../img/lima/icon-2.webp"
import Icon3 from "../img/lima/icon-3.webp"
import Icon4 from "../img/lima/icon-4.webp"  

export default function ForWhom() {
  const items = [
    {
      title: "Для тих, хто любить dark fantasy та sci-fi",
      description: "похмурі світи, тривожну атмосферу, таємниці, викривлену реальність і відчуття чогось більшого за звичний світ",
      icon: Icon1
    },
    {
      title: "Для підлітків і молодих дорослих",
      description: "яким близькі історії про вибір, страх, внутрішню силу, дорослішання і боротьбу з невідомим",
      icon: Icon2
    },
    {
      title: "Для читачів",
      description: "які цінують не лише екшен, а й глибину — коли фантастика поєднується з емоціями, сенсами, символами та внутрішнім шляхом героя",
      icon: Icon3
    },
    {
      title: "Для тих, кому набридли шаблонні сюжети",
      description: " і хочеться чогось темного, атмосферного, візуально сильного й такого, що залишає слід після прочитання.",
      icon: Icon4
    }
  ];

  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Blurred background with torn strokes effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-0 w-96 h-96 bg-red-500 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-20 w-80 h-80 bg-red-400 blur-3xl rounded-full"></div>
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-red-600 blur-2xl rounded-full opacity-50"></div>
      </div>

      {/* Torn/ragged stroke effect overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
          <defs>
            <filter id="roughEdges">
              <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="4" result="noise" />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="15" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <path
            d="M 600 0 L 650 200 L 700 100 L 750 250 L 800 150 L 850 300 L 900 200 L 950 350 L 1000 250 L 1050 400 L 1100 300 L 1150 450 L 1200 400"
            stroke="#991b1b"
            strokeWidth="2"
            fill="none"
            filter="url(#roughEdges)"
          />
          <path
            d="M 600 800 L 550 600 L 500 700 L 450 550 L 400 650 L 350 500 L 300 600 L 250 450 L 200 550 L 150 400 L 100 500 L 50 350 L 0 400"
            stroke="#991b1b"
            fillOpacity="0.3"
            fill="url(#roughEdges)"
          />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-white">
          Для кого ця книга
        </h2>
        <p className="text-center text-zinc-300 dark:text-gray-300 mb-16 text-lg">
          Знайди себе в цьому списку
        </p>

        {/* Grid of items */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex gap-6 p-6 rounded-lg bg-black/50 dark:bg-gray-900/50 backdrop-blur-sm border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-gradient-to-br text-2xl">
                  <img src={item.icon} alt={item.title} />
                </div>
              </div>

              {/* Text */}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-zinc-300">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
