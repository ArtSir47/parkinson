const advantages = [
	{
		title: 'Термостабільність',
		text: 'Повне збереження властивостей у критичних температурних діапазонах та при тривалому зберіганні',
		icon: (
			<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
				<circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
				<circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
				<path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
			</svg>
		),
	},
	{
		title: 'Прогнозованість',
		text: 'Стабільна енерговіддача та гарантована фугасна дія при кожному спрацюванні',
		icon: (
			<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
				<path d="M12 3v9l6 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
				<circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
			</svg>
		),
	},
	{
		title: 'Ефективність ураження',
		text: 'Оптимальна геометрія формування та розповсюдження уламкової хмари',
		icon: (
			<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
				<path d="M12 3 5 6v5c0 4.2 2.8 7.9 7 9 4.2-1.1 7-4.8 7-9V6l-7-3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
				<path d="m9.5 12 1.8 1.8 3.2-3.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
			</svg>
		),
	},
	{
		title: 'Безпека',
		text: 'Максимальний рівень захисту персоналу під час виробництва, логістики та експлуатації',
		icon: (
			<svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
				<path d="M4 7h10M4 12h16M4 17h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
				<circle cx="16" cy="7" r="2" stroke="currentColor" strokeWidth="1.8" />
				<circle cx="10" cy="17" r="2" stroke="currentColor" strokeWidth="1.8" />
			</svg>
		),
	},
]

function Advantages() {
	return (
		<section id="advantages" className="scroll-mt-28 bg-neutral-950 px-6 py-20 text-white lg:px-12">
			<div className="mx-auto max-w-6xl">
				<div className="text-center">
					<p className="pl-akcent">Переваги виконання №3 (TNT)</p>
					<h2 className="text-3xl font-bold leading-tight md:text-4xl">Чому ми перейшли на TNT?</h2>
					<p className="mt-4 mx-auto max-w-3xl text-zinc-200">
						На основі виробничої практики та експлуатації ми обрали варіант виконання №3 через його незаперечні технічні переваги
					</p>	
				</div>
				

				<div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
					{advantages.map((item) => (
						<article
							key={item.title}
							className="rounded-xl border border-zinc-700/80 bg-zinc-900/60 p-5"
						>
							<span className="flex h-11 w-11 items-center justify-center rounded-lg border border-orange-400/45 bg-orange-500/10 text-orange-300">
								{item.icon}
							</span>
							<h3 className="mt-4 text-lg font-semibold text-zinc-100">{item.title}</h3>
							<p className="mt-2 text-sm text-zinc-300">{item.text}</p>
						</article>
					))}
				</div>

				<p className="mt-8 border-l-2 border-orange-400 pl-4 text-lg font-semibold text-orange-100">
					Жодних випадковостей. Тільки розрахунок та прогнозований результат.
				</p>
			</div>
		</section>
	)
}

export default Advantages
