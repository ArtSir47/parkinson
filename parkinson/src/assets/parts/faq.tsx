import { useState } from 'react'
import { ChevronDownIcon } from '@heroicons/react/24/outline'

const faqItems = [
	{
		question: 'Чому це актуально зараз?',
		answer: 'Тому що у часи криз і змін організації часто стають ще більш бюрократичними. "Закони Паркінсона" допомагають зрозуміти, чому системи втрачають ефективність — і як цього уникнути.',
	},
	{
		question: 'Чи це лише для бізнесу?',
		answer: 'Ні, це для кожного, хто хоче встигати жити, а не лише працювати.',
	},
	{
		question: 'Чи можна купити 10 примірників на подарунок команді?',
		answer: 'Так, при замовленні від 5 штук діє додаткова знижка — зверніться в чат.',
	},
	{
		question: 'Чи буде книга продаватися в книгарнях?',
		answer: 'Так, після офіційного релізу книга з\'явиться в книгарнях та онлайн-магазинах. Але спеціальна ціна передзамовлення та лімітоване тиснення на обкладинці доступні лише зараз.',
	},
	{
		question: 'Чи є в книзі ілюстрації або схеми?',
		answer: 'Книга містить графіки, ілюстрації та схематичні пояснення, які Паркінсон використовував для демонстрації своїх законів. Вони роблять ідеї книги ще зрозумілішими.',
	},
	{
		question: 'Це перший переклад українською?',
		answer: 'Так. Це - перше повне сучасне українське видання, підготовлене редакцією спеціально для українського читача.',
	},
	{
		question: 'Чи буде електронна версія?',
		answer: 'Електронна версія планується після виходу друкованого накладу. Першими книгу отримають читачи, які оформили передзамовлення.',
	},
	{
		question: 'Коли я отримаю свою книгу?',
		answer: 'Відправлення передзамовлень почнеться рівно за … днів, одразу після виходу книги з друку. Доставка здійснюється Новою Поштою та Укрпоштою по всій Україні та за кордон.',
	},
]

export default function FAQ() {
	const [openIndex, setOpenIndex] = useState(0)

	const toggleAccordion = (index: number) => {
		setOpenIndex(openIndex === index ? -1 : index)
	}

	return (
		<section id="faq" className="scroll-mt-28 bg-neutral-950 px-6 py-20 text-white lg:px-12">
			<div className="mx-auto max-w-3xl">
				<div className="text-center mb-16">
					<h2 className="text-4xl lg:text-5xl font-bold mb-4">Часті питання</h2>
					<p className="text-lg text-gray-400">Все, що вам потрібно знати про книгу</p>
				</div>

				<div className="space-y-4">
					{faqItems.map((item, index) => (
						<div
							key={index}
							className="border border-gray-700 rounded-lg overflow-hidden hover:border-gray-600 transition-colors"
						>
							<button
								onClick={() => toggleAccordion(index)}
								className="w-full flex items-center justify-between px-6 py-4 bg-neutral-900 hover:bg-neutral-800 transition-colors"
							>
								<h3 className="text-lg font-semibold text-left">{item.question}</h3>
								<ChevronDownIcon
									className={`h-5 w-5 flex-shrink-0 transition-transform duration-300 ${
										openIndex === index ? 'rotate-180' : ''
									}`}
									aria-hidden="true"
								/>
							</button>

							{openIndex === index && (
								<div className="px-6 py-4 bg-neutral-950 border-t border-gray-700">
									<p className="text-gray-300 leading-relaxed">{item.answer}</p>
								</div>
							)}
						</div>
					))}
				</div>
			</div>
		</section>
	)
}
