import LimaMocUp from '../img/parkinson/parkinson-mocup.webp'
import LimaFonFs from '../img/lima/fs.webp'
import Form from './form'

function FirstScreen() {
	return (
		<section className="relative overflow-hidden bg-white text-stone-900 md:p-12">
			{/* Background */}
			<div className="absolute inset-0 z-0">
				<img 
					src={LimaFonFs} 
					alt=""
					className="h-full w-full object-cover opacity-10"
				/>
				<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(193,10,13,0.14),_transparent_34%),radial-gradient(circle_at_right,_rgba(245,158,11,0.12),_transparent_28%),linear-gradient(180deg,_rgba(255,255,255,0.96),_rgba(255,255,255,0.98))]" />
			</div>

			{/* Content */}
			<div className="relative z-10 mx-auto max-w-7xl items-start gap-8 px-6 pb-14 pt-24 md:grid md:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:gap-10 lg:px-10">
				<div className="space-y-5 max-md:mb-8 lg:order-1">
					<div className="flex flex-wrap items-center gap-3">
						<span className="rounded-full border border-[#c10a0d]/15 bg-white/85 px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] text-[#9f0a0d] shadow-[0_10px_30px_rgba(120,32,24,0.08)]">
							Перше повне видання українською мовою
						</span>
					</div>

					<p className="max-w-xl text-sm font-semibold uppercase tracking-[0.3em] text-stone-500 md:text-base">
						Книга, яка пояснює, куди зникає ваша ефективність
					</p>

					<h1 className="max-w-3xl text-4xl font-black uppercase leading-none text-stone-900 sm:text-5xl md:text-6xl">
						ЗАКОНИ ПАРКІНСОНА
					</h1>

					<div className="relative flex justify-start md:justify-center lg:justify-start">
						<div className="absolute -left-2 top-10 h-40 w-40 rounded-full bg-[#c10a0d]/10 blur-3xl" />
						<div className="absolute bottom-8 right-0 h-52 w-52 rounded-full bg-amber-300/20 blur-3xl" />
						<div className="relative rounded-2xl backdrop-blur-sm">
							<img
								src={LimaMocUp}
								alt="ЗАКОНИ ПАРКІНСОНА - обкладинка книги"
								className="rounded-2xl drop-shadow-[0_24px_40px_rgba(84,36,16,0.28)]"
							/>
						</div>
					</div>
				</div>

				<div className="space-y-5 lg:order-2">
					<p className="max-w-2xl text-lg leading-8 text-stone-700 md:text-xl">
						Ви коли-небудь помічали, що заповнення простої анкети займає цілий день, якщо у вас немає інших справ? Або що наради щодо кольору стін у коридорі тривають довше, ніж обговорення річного бюджету?
					</p>

					<div className="max-w-2xl rounded-2xl border border-[#c10a0d]/10 bg-white/80 p-6 shadow-[0_24px_60px_rgba(120,32,24,0.12)] backdrop-blur-sm md:p-8">
						<p className="text-base leading-7 text-stone-700 md:text-lg md:leading-8">
							<span className="font-semibold text-[#9f0a0d]">Це не випадковість.</span> Світ змінився, але ми досі потрапляємо у ту саму пастку низької продуктивності. Дайте собі місяць на звіт — і ви писатимете його місяць. Дайте собі годину — і ви впораєтеся за 60 хвилин. Ця книга 70 років пояснює причини та способи подолання корпоративної та особистої неефективності на робочому місці.
						</p>
					</div>

					<div className="rounded-2xl border border-stone-200 bg-white/92 p-6 shadow-[0_24px_80px_rgba(68,39,24,0.12)] md:p-8">
						<Form variant="light" />
					</div>
				</div>
			</div>
		</section>
	)
}

export default FirstScreen
