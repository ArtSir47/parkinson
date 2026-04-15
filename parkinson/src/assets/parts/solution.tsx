import Mockup2 from '../img/parkinson/parkinson-mocup-2.webp'

export default function Solution() {
	const fragmentItems = [
		'Як створюється робота на порожньому місці.',
		'Чому чиновник А завжди наймає помічників Б та В, а не конкурента Г.',
		'5 сторінок, які змінять вашу оптику сприйняття реальності.',
	]

	return (
		<section className="bg-white py-16 md:py-24">
			<div className="mx-auto max-w-7xl px-6 md:px-8 lg:px-12">
				{/* Main Content */}
				<div className="space-y-8 max-w-4xl mb-8">
					{/* Header */}
					<div className="space-y-3">
						<h2 className="text-2xl font-black uppercase leading-tight text-stone-900 md:text-3xl lg:text-4xl">
							ЩО ВСЕРЕДИНІ: ВІД МАТЕМАТИКИ ДО САТИРИ
						</h2>
					</div>

					{/* Introduction */}
					<div className="space-y-4">
						<p className="text-base leading-7 text-stone-700 md:text-lg md:leading-8">
							<span className="font-semibold text-[#9f0a0d]">
								І Сирил Норткот Паркінсон описав їх із точністю науковця і сарказмом блискучого сатирика.
							</span>
						</p>
					</div>

					{/* Key Concepts */}
					<div className="space-y-3">
						<ul className="space-y-3 text-sm leading-6 md:text-base md:leading-7 text-stone-700">
							<li className="flex items-start gap-3">
								<span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c10a0d] flex-shrink-0" aria-hidden="true" />
								<span>
									<span className="font-semibold text-stone-900">Коефіцієнт марності:</span> Чому чим більше людей, тим менша ймовірність ухвалення розумного рішення? Чому після 21 фахівця орган стає некерованим?
								</span>
							</li>
							<li className="flex items-start gap-3">
								<span className="mt-1 inline-block h-2.5 w-2.5 rounded-full bg-[#c10a0d] flex-shrink-0" aria-hidden="true" />
								<span>
									<span className="font-semibold text-stone-900">Фінансова неграмотність:</span> Чому люди легше погоджуються на витрату мільйона, якого вони ніколи не бачили в очі, ніж на витрату сотні, яку вони заробляють щодня?
								</span>
							</li>
						</ul>
					</div>

					{/* Recognition Text */}
					<div className="rounded-xl border border-stone-200 bg-stone-50 px-5 py-4 md:px-6 md:py-5">
						<p className="text-base leading-6 md:text-lg md:leading-7 text-stone-700">
							<span className="font-semibold text-stone-900">
								З перших сторінок ви почнете помічати, як багато процесів у роботі виглядають занадто знайомо
							</span>
						</p>
					</div>
				</div>
				{/* Fragment Introduction */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
					<div>
						<div className="space-y-4">
							<div>
								<p className="font-semibold text-stone-900 text-base md:text-lg">Ефект після прочитання.</p>
								<p className="mt-1.5 text-sm leading-6 md:text-base md:leading-7 text-stone-700">
									Ця книга дає рідкісне відчуття: «Тепер усе стало на свої місця»
								</p>
							</div>

							<p className="font-semibold text-stone-900 text-base md:text-lg">
								Спробуйте «Закони Паркінсона» на смак прямо зараз!
							</p>

							<p className="text-sm leading-6 md:text-base md:leading-7 text-stone-700">
								Не вірте нам на слово — відчуйте гостроту розуму та сарказм автора самостійно. Ми відкрили доступ до першого розділу, щоб ви могли переконатися: ця книга про вас, вашу роботу та ваш офіс.
							</p>
						</div>

						{/* Fragment Content */}
						<div className="space-y-4">
							<p className="font-semibold text-stone-900 text-base">У фрагменті:</p>
							
							{/* Horizontal List */}
							<div className="flex flex-wrap gap-2">
								{fragmentItems.map((item) => (
									<div
										key={item}
										className="rounded-full border border-[#c10a0d]/20 bg-[#c10a0d]/8 px-4 py-2 text-xs leading-5 text-stone-700 md:text-sm md:px-5 md:py-2.5"
									>
										{item}
									</div>
								))}
							</div>

							{/* Reading Time */}
							<p className="text-sm leading-6 md:text-base md:leading-7 text-stone-700">
								<span className="font-semibold text-stone-900">Читання займає 6 хвилин.</span> Просвітлення триває все життя
							</p>
						</div>

						{/* CTA Button */}
						<div className="pt-4">
							<button className="group relative inline-flex items-center justify-center gap-2 rounded-lg bg-[#c10a0d] px-8 py-3.5 font-semibold text-white shadow-[0_8px_24px_rgba(193,10,13,0.3)] transition-all hover:bg-[#a20a0a] hover:shadow-[0_12px_32px_rgba(193,10,13,0.4)] active:scale-95 md:px-10 md:py-4">
								ЧИТАТИ ПЕРШИЙ РОЗДІЛ
							</button>
							<p className="mt-2 text-xs text-stone-500 md:text-sm">
								PDF / інтерактивний фрагмент (5–7 сторінок)
							</p>
						</div>
					</div>
					<div>
						<img
							src={Mockup2}
							alt="ЗАКОНИ ПАРКІНСОНА - фрагмент книги"
							className="rounded-2xl shadow-[0_30px_70px_rgba(35,24,18,0.35)]" />
					</div>
				</div>
					
				
			</div>
		</section>
	)
}
