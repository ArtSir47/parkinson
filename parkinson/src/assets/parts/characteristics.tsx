import NatoImage from '../img/nato_image.webp'

const items = [
	{
		title: 'Номенклатурний номер НАТО',
		text: '1345-61-019-0539',
	},
	{
		title: 'Основна речовина',
		text: 'Тринітротолуол (TNT) згідно з MIL-DTL-248D',
	},
	{
		title: 'Уламки',
		text: 'ролик 6х6 мм вагою 1,16 грамів (як в ОЗМ-72)',
	},
	{
		title: 'Маса ВР',
		text: '670 уламків вагою 780 грамів',
	},
	{
		title: 'Виробник',
		text: 'ТОВ «Комбат Констракшн»',
	}
]

function Characteristics() {
	return (
		<section id="characteristics" className="scroll-mt-28 bg-neutral-950 px-6 py-20 text-white lg:px-12">
			<div className="mx-auto max-w-6xl mb-12 text-center">
				<p className="pl-akcent">Характеристики та стандарти NATO</p>

				<h2 className="text-3xl font-bold leading-tight md:text-4xl mb-6">Технічні дані, що вселяють впевненість</h2>

				<p>Наша продукція має чітку ідентифікацію в межах Альянсу та відповідає жорстким вимогам до боєприпасів.</p>
			</div>
			<div className="mx-auto grid max-w-6xl overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-900/60 lg:grid-cols-2">
				<div className="p-6 sm:p-8 lg:p-10">

					<ul className="mt-6 space-y-3">
						{items.map((item, index) => (
							<li
								key={`${item.title}-${index}`}
								className="flex items-center gap-3 rounded-lg border border-zinc-700/80 bg-zinc-950/65 px-4 py-3"
							>
								<span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-orange-500/15 text-sm font-semibold text-orange-300">
									{index + 1}
								</span>
								<div>
									<p className="font-semibold text-zinc-100">{item.title}</p>
									<p className="text-sm text-zinc-300">{item.text}</p>
								</div>
							</li>
						))}
					</ul>

					<p className="mt-8 border-l-2 border-orange-400 pl-4 text-lg font-semibold text-orange-100">
						«Дзиґа» — шансів на втечу у ворога немає
					</p>
				</div>

				<div className="relative min-h-[320px] border-t border-zinc-700/80 lg:border-t-0 lg:border-l">
					<div className="absolute inset-0 flex items-center justify-center">
						<div className="relative h-full w-full">
							<img src={NatoImage} alt="NATO" className="absolute inset-0 h-full w-full object-cover" />
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Characteristics
