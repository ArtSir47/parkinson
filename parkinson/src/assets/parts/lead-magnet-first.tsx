import CastleWoman from "../img/lima/fs.webp"
import Form from "./form"

function LeadMagnetFirst() {

    const benefits = [
        {
            title: "Економія 20-30%",
            description: "Ціна під час передпродажу значно нижча за роздрібну."
        },
        {
            title: "Ексклюзив",
            description: "ПРОНУМЕРОВАНИЙ примірник першого накладу з автографом автора (тільки для перших 100 замовлень)."
        },
        {
            title: "Лімітована карта Перехрестя",
            description: "Тільки для передзамовлення (мерч)"
        },
        {
            title: "Ціна для перших",
            description: "Хто обрав цей світ"
        }
    ]

    return (
        <section className="py-16 px-4 bg-gray-50" id="buy">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-12 gap-8 items-center">
                    
                    {/* Left: Benefits Cards (1-4 columns) */}
                    <div className="md:col-span-4 col-span-12 space-y-4 max-md:grid max-md:grid-cols-2 justify-items-stretch max-md:gap-3 order-1">
                        {benefits.map((benefit, index) => (
                            <div key={index} className="bg-white rounded-lg shadow p-5 border-l-4 border-black hover:shadow-lg transition max-md:h-full">
                                <h3 className="font-bold text-lg text-gray-800 mb-2">{benefit.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Center: Image (5-8 columns) */}
                    <div className="md:col-span-4 sm:col-span-6 col-span-12 flex justify-center md:order-2 order-3 h-full">
                        <img 
                            src={CastleWoman} 
                            alt="Castle Woman" 
                            className="w-full max-w-sm rounded-lg shadow-lg object-cover"
                        />
                    </div>

                    {/* Right: Form (9-12 columns) */}
                    <div className="md:col-span-4 sm:col-span-6 col-span-12 md:order-3 order-2">
                        <Form variant="light" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default LeadMagnetFirst