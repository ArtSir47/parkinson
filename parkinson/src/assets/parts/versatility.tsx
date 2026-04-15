const features = [
	{
		title: 'Оптимальна вага',
		description: '250 г вибухової речовини забезпечують ідеальний баланс між корисним навантаженням дрона та радіусом суцільного ураження.',
		icon: (
			<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
				<path d="M12 4v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
				<path d="M8 8l4-4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
				<rect x="4" y="14" width="16" height="6" rx="3" stroke="currentColor" strokeWidth="1.8" />
			</svg>
		),
	},
	{
		title: 'Універсальне кріплення',
		description: 'Форм-фактор виробу дозволяє швидку адаптацію під стандартні системи скиду',
		icon: (
			<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
				<rect x="3.8" y="9.2" width="16.4" height="5.6" rx="2.8" stroke="currentColor" strokeWidth="1.8" />
				<path d="M8 9V6.8a1.8 1.8 0 0 1 1.8-1.8h4.4A1.8 1.8 0 0 1 16 6.8V9" stroke="currentColor" strokeWidth="1.8" />
				<path d="M8 15v2.2A1.8 1.8 0 0 0 9.8 19h4.4a1.8 1.8 0 0 0 1.8-1.8V15" stroke="currentColor" strokeWidth="1.8" />
			</svg>
		),
	},
	{
		title: 'Гарантована ініціація',
		description: 'Сумісність для забезпечення повітряного підриву',
		icon: (
			<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
				<path d="M12 4.5 6.5 7.2v4.3c0 3.4 2.3 6.4 5.5 7 3.2-.6 5.5-3.6 5.5-7V7.2L12 4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
				<path d="m9.7 12 1.7 1.7 3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		),
	},
]

function Versatility() {
	return (
		<section className="bg-neutral-950 px-6 py-20 text-white lg:px-12">
			<div className="mx-auto max-w-6xl">

				<p className="pl-akcent">
					Універсальність – Бойова частина для БПЛА
				</p>

				<h2 className="text-3xl font-bold leading-tight md:text-4xl text-center">Ефективне рішення - протипіхотна бойова частина дронів-камікадзе</h2>

				<div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
					{features.map((feature) => (
						<div
							key={feature.title}
							className="flex gap-4 rounded-xl border border-zinc-700/80 bg-zinc-900/60 p-4"
						>
							<span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-orange-400/45 bg-orange-500/10 text-orange-300">
								{feature.icon}
							</span>
							<div>
								<p className="text-base font-medium text-zinc-100 md:text-lg">{feature.title}</p>
								<p className="mt-1 text-zinc-400 text-sm md:text-base">{feature.description}</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

export default Versatility
