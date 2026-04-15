import AgitatePhoto from '../img/parkinson/work-parkinson.webp'

export default function Agitate() {
	const questions = [
		'Чому кількість працівників зростає, а обсяг виконаної роботи — ні?',
		'Чому невелике завдання іноді займає цілий день?',
		'Чому наради тривають довше, ніж ухвалення важливих рішень?',
		'Як «ефект велосипедної стоянки» змушує топменеджерів витрачати години на дрібниці?',
		'Чому ідеальна штаб-квартира будується саме тоді, коли компанія починає занепадати?',
	]

	return (
		<section className="relative overflow-hidden bg-white py-16 md:py-24">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:pr-[30vw] lg:pl-8">
				<div className="space-y-3 rounded-3xl border border-[#c10a0d]/15 bg-white/85 p-6 shadow-[0_24px_60px_rgba(120,32,24,0.08)] backdrop-blur-sm md:p-8 relative z-20">
					<h2 className="text-2xl font-black uppercase leading-tight text-stone-900 md:text-3xl">
						ЧОМУ ВАША КОМПАНІЯ ПОМИРАЄ, ПОКИ ВИ ПРАЦЮЄТЕ?
					</h2>

					<p className="text-sm leading-6 text-stone-700 md:text-base md:leading-7">
						Сирил Норткот Паркінсон — не просто сатирик. Він геніальний історик і соціолог, який вивід формулу бюрократичного абсурду.
					</p>

					<p className="text-sm font-semibold uppercase tracking-[0.08em] text-[#9f0a0d] md:text-base">
						У цій книзі ви знайдете відповіді на питання:
					</p>

					<ul className="space-y-1.5 text-sm leading-5 text-stone-700 md:text-base md:leading-6">
						{questions.map((question) => (
							<li key={question} className="flex items-start gap-2.5">
								<span className="mt-1.5 inline-block h-2 w-2 rounded-full bg-[#c10a0d] flex-shrink-0" aria-hidden="true" />
								<span>{question}</span>
							</li>
						))}
					</ul>

					<p className="rounded-xl border border-[#c10a0d]/20 bg-[#c10a0d]/8 px-4 py-3 text-sm font-semibold leading-6 text-[#7f090b] md:text-base">
						Після цієї книги ви почнете бачити закономірності там, де раніше спостерігали хаос!
					</p>
				</div>

				<div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[50vw] lg:block">
					<img
						src={AgitatePhoto}
						alt=""
						aria-hidden="true"
						className="h-full w-full object-cover object-center"
						loading="lazy"
					/>
					<div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-white" />
				</div>
			</div>

			<div className="mt-3 lg:hidden px-4">
				<img
					src={AgitatePhoto}
					alt="Портрет жінки, що символізує напругу та хаос у роботі компанії"
					className="h-32 w-full rounded-2xl object-cover shadow-[0_30px_70px_rgba(35,24,18,0.35)]"
					loading="lazy"
				/>
			</div>
		</section>
	)
}
