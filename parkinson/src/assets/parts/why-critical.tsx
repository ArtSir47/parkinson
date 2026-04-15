import {
	SparklesIcon,
	CheckBadgeIcon,
	CursorArrowRaysIcon,
} from '@heroicons/react/24/solid'

const items = [
	{
		icon: SparklesIcon,
		title: 'Підприємцям',
		description: 'щоб не побудувати «корпоративного монстра»',
	},
	{
		icon: CheckBadgeIcon,
		title: 'Менеджерам',
		description: 'щоб перестати бути заручниками нескінченних узгоджень',
	},
	{
		icon: CursorArrowRaysIcon,
		title: 'Фрилансерам',
		description: 'щоб нарешті відокремити реальну роботу від імітації зайнятості',
	},
	{
		icon: CheckBadgeIcon,
		title: 'Держслужбовцям та реформаторам',
		description: 'щоб зрозуміти ворога зсередини',
	},
]

export default function WhyCritical() {
	return (
		<section className="bg-white py-16 md:py-24">
			<div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
				{/* Title */}
				<h2 className="mb-8 text-3xl font-black uppercase leading-tight text-stone-900 md:text-4xl">
					Чому це критично важливо прочитати у 2026 році
				</h2>

				{/* Highlighted text block - Issue 1 */}
				<div className="mb-12 rounded-2xl border border-[#c10a0d]/20 bg-[#c10a0d]/8 px-6 py-5 md:px-8 md:py-6">
					<p className="text-base font-semibold leading-7 text-[#7f090b] md:text-lg md:leading-8">
						Керування в Zoom, Slack та Teams прискорило робочі процеси, але не розв'язали
						питання ефективності. Більш того проблемні структури розростаються швидше.
					</p>
				</div>

				{/* Section title */}
				<h3 className="mb-6 text-xl font-bold uppercase tracking-[0.05em] text-stone-900 md:text-2xl">
					Кому потрібна ця книга (і кому ні)
				</h3>

				{/* Icons list */}
				<div className="mb-12 grid gap-6 md:grid-cols-2">
					{items.map((item) => {
						const Icon = item.icon
						return (
							<div key={item.title} className="flex gap-4">
								<div className="flex-shrink-0">
									<div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c10a0d]/15">
										<Icon className="h-6 w-6 text-[#c10a0d]" aria-hidden="true" />
									</div>
								</div>
								<div className="flex-1">
									<h4 className="font-bold text-stone-900">{item.title}</h4>
									<p className="mt-1 text-sm text-stone-600">{item.description}</p>
								</div>
							</div>
						)
					})}
				</div>

				{/* Highlighted text block - Issue 2 */}
				<div className="rounded-2xl border border-[#c10a0d]/20 bg-[#c10a0d]/8 px-6 py-5 md:px-8 md:py-6">
					<p className="text-base font-semibold leading-7 text-[#7f090b] md:text-lg md:leading-8">
						Не читайте цю книгу, якщо ви любите 3-годинні наради та звіти про звіти!
					</p>
				</div>
			</div>
		</section>
	)
}
