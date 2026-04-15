import { useEffect, useMemo, useState } from 'react'

type PressItem = {
	title: string
	description: string
	link: string
	image?: string
}

type VideoItem = {
	title: string
	videoId: string
}

const pressItems: PressItem[] = [
	{
		title: 'Forbes Ukraine: «Дзиґа» у фокусі оборонних рішень',
		description:
			'Огляд ключових особливостей виробу та його ролі в сучасних сценаріях застосування.',
		link: '#',
	},
	{
		title: 'Liga.Tech: нові підходи до точного наведення',
		description:
			'Матеріал про інженерні рішення команди та перспективи масштабування виробництва.',
		link: '#',
	},
	{
		title: 'Мілітарний: практичний досвід використання',
		description:
			'Редакційний розбір польових відгуків та ефективності системи у реальних умовах.',
		link: '#',
	},
	{
		title: 'Економічна Правда: інвестиції в defense-tech',
		description:
			'Як українські розробки зміцнюють технологічну стійкість та експортний потенціал.',
		link: '#',
	},
	{
		title: 'NV Бізнес: виробнича надійність та контроль якості',
		description:
			'Процеси тестування, серійне складання та ключові метрики стабільної роботи.',
		link: '#',
	},
]

const videoItems: VideoItem[] = [
	{
		title: 'Огляд продукту: ключові особливості',
		videoId: 'kXYiU_JCYtU',
	},
	{
		title: 'Робота системи в польових умовах',
		videoId: 'YVkUvmDQ3HY',
	},
	{
		title: 'Репортаж про команду розробки',
		videoId: 'HyHNuVaZJ-k',
	},
	{
		title: 'Інтерв’ю про масштабування виробництва',
		videoId: 'ViwtNLUqkMY',
	},
]

const mobileBreakpoint = 768

function Smi() {
	const [currentIndex, setCurrentIndex] = useState(0)
	const [newsSlidesPerView, setNewsSlidesPerView] = useState(3)
	const [videoIndex, setVideoIndex] = useState(0)
	const [videoSlidesPerView, setVideoSlidesPerView] = useState(2)
	const [newsDragStartX, setNewsDragStartX] = useState<number | null>(null)
	const [videoDragStartX, setVideoDragStartX] = useState<number | null>(null)

	useEffect(() => {
		const updateSlidesPerView = () => {
			const isMobile = window.innerWidth < mobileBreakpoint
			setNewsSlidesPerView(isMobile ? 1 : 3)
			setVideoSlidesPerView(isMobile ? 1 : 2)
		}

		updateSlidesPerView()
		window.addEventListener('resize', updateSlidesPerView)

		return () => window.removeEventListener('resize', updateSlidesPerView)
	}, [])

	const maxNewsIndex = Math.max(pressItems.length - newsSlidesPerView, 0)
	const maxVideoIndex = Math.max(videoItems.length - videoSlidesPerView, 0)
	const safeNewsIndex = Math.min(currentIndex, maxNewsIndex)
	const safeVideoIndex = Math.min(videoIndex, maxVideoIndex)

	const slideWidthClass = useMemo(
		() => (newsSlidesPerView === 1 ? 'basis-full' : 'basis-1/3'),
		[newsSlidesPerView],
	)

	const videoSlideWidthClass = useMemo(
		() => (videoSlidesPerView === 1 ? 'basis-full' : 'basis-1/2'),
		[videoSlidesPerView],
	)

	const goPrev = () =>
		setCurrentIndex((prev) => {
			const clamped = Math.min(prev, maxNewsIndex)
			return clamped === 0 ? maxNewsIndex : clamped - 1
		})
	const goNext = () =>
		setCurrentIndex((prev) => {
			const clamped = Math.min(prev, maxNewsIndex)
			return clamped === maxNewsIndex ? 0 : clamped + 1
		})
	const goVideoPrev = () =>
		setVideoIndex((prev) => {
			const clamped = Math.min(prev, maxVideoIndex)
			return clamped === 0 ? maxVideoIndex : clamped - 1
		})
	const goVideoNext = () =>
		setVideoIndex((prev) => {
			const clamped = Math.min(prev, maxVideoIndex)
			return clamped === maxVideoIndex ? 0 : clamped + 1
		})

	const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		setNewsDragStartX(event.clientX)
	}

	const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
		if (newsDragStartX === null) {
			return
		}

		const delta = event.clientX - newsDragStartX
		const threshold = 40

		if (delta > threshold) {
			goPrev()
		} else if (delta < -threshold) {
			goNext()
		}

		setNewsDragStartX(null)
	}

	const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'ArrowLeft') {
			event.preventDefault()
			goPrev()
		}

		if (event.key === 'ArrowRight') {
			event.preventDefault()
			goNext()
		}
	}

	const handleVideoPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
		setVideoDragStartX(event.clientX)
	}

	const handleVideoPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
		if (videoDragStartX === null) {
			return
		}

		const delta = event.clientX - videoDragStartX
		const threshold = 40

		if (delta > threshold) {
			goVideoPrev()
		} else if (delta < -threshold) {
			goVideoNext()
		}

		setVideoDragStartX(null)
	}

	const handleVideoKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
		if (event.key === 'ArrowLeft') {
			event.preventDefault()
			goVideoPrev()
		}

		if (event.key === 'ArrowRight') {
			event.preventDefault()
			goVideoNext()
		}
	}

	return (
		<section className="bg-neutral-950 px-6 py-20 text-white lg:px-12">
			<div className="mx-auto max-w-6xl">
				<h2 className="text-3xl font-bold leading-tight md:text-4xl">ЗМІ про нас</h2>
				<p className="mt-4 max-w-3xl text-zinc-200">
					Ключові згадки у медіа про продукт, команду та технологічний підхід.
				</p>

				<div className="mt-8 overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-900/60 p-4 sm:p-6">
					<div
						className="overflow-hidden cursor-grab active:cursor-grabbing"
						onPointerDown={handlePointerDown}
						onPointerUp={handlePointerUp}
						onPointerCancel={() => setNewsDragStartX(null)}
						tabIndex={0}
						onKeyDown={handleKeyDown}
					>
						<div
							className="flex transition-transform duration-500 ease-out"
							style={{ transform: `translateX(-${(100 / newsSlidesPerView) * safeNewsIndex}%)` }}
						>
							{pressItems.map((item) => (
								<a
									key={item.title}
									href={item.link}
									className={`shrink-0 p-2 ${slideWidthClass}`}
								>
									<article className="h-full rounded-xl border border-zinc-700/80 bg-zinc-950/60 p-4 transition hover:border-orange-400/45">
										{item.image ? (
											<img
												src={item.image}
												alt={item.title}
												className="h-40 w-full rounded-lg border border-zinc-700/80 object-cover"
												loading="lazy"
											/>
										) : (
											<div className="flex h-40 w-full items-center justify-center rounded-lg border border-dashed border-zinc-600 bg-zinc-900 text-sm text-zinc-400">
												Немає зображення
											</div>
										)}
										<h3 className="mt-4 text-lg font-semibold text-zinc-100">{item.title}</h3>
										<p className="mt-2 text-sm text-zinc-300">{item.description}</p>
									</article>
								</a>
							))}
						</div>
					</div>

					<div className="mt-5 flex items-center justify-between gap-3">
						<button
							type="button"
							onClick={goPrev}
							className="rounded-lg border border-zinc-700/80 bg-zinc-950/60 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-orange-400/45 hover:text-orange-200"
						>
							← Попередній
						</button>

						<p className="text-sm text-zinc-200">Слайдів: {newsSlidesPerView === 1 ? '1 (mobile)' : '3 (desktop)'}</p>

						<button
							type="button"
							onClick={goNext}
							className="rounded-lg border border-zinc-700/80 bg-zinc-950/60 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-orange-400/45 hover:text-orange-200"
						>
							Наступний →
						</button>
					</div>
				</div>

				<div className="mt-6 overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-900/60 p-4 sm:p-6">
					<h3 className="text-2xl font-bold leading-tight text-zinc-100">Відео про нас</h3>

					<div
						className="mt-4 overflow-hidden cursor-grab active:cursor-grabbing"
						onPointerDown={handleVideoPointerDown}
						onPointerUp={handleVideoPointerUp}
						onPointerCancel={() => setVideoDragStartX(null)}
						tabIndex={0}
						onKeyDown={handleVideoKeyDown}
					>
						<div
							className="flex transition-transform duration-500 ease-out"
							style={{ transform: `translateX(-${(100 / videoSlidesPerView) * safeVideoIndex}%)` }}
						>
							{videoItems.map((video) => (
								<div key={video.title} className={`shrink-0 p-2 ${videoSlideWidthClass}`}>
									<article className="rounded-xl border border-zinc-700/80 bg-zinc-950/60 p-4">
										<div className="relative aspect-video w-full overflow-hidden rounded-lg border border-zinc-700/80 bg-black">
											<iframe
												className="h-full w-full"
												src={`https://www.youtube.com/embed/${video.videoId}`}
												title={video.title}
												allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
												referrerPolicy="strict-origin-when-cross-origin"
												allowFullScreen
												loading="lazy"
											/>
										</div>
										<p className="mt-3 text-sm text-zinc-300">{video.title}</p>
									</article>
								</div>
							))}
						</div>
					</div>

					<div className="mt-5 flex items-center justify-between gap-3">
						<button
							type="button"
							onClick={goVideoPrev}
							className="rounded-lg border border-zinc-700/80 bg-zinc-950/60 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-orange-400/45 hover:text-orange-200"
						>
							← Попередній
						</button>

						<p className="text-sm text-zinc-200">Фреймів: {videoSlidesPerView === 1 ? '1 (mobile)' : '2 (desktop)'}</p>

						<button
							type="button"
							onClick={goVideoNext}
							className="rounded-lg border border-zinc-700/80 bg-zinc-950/60 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-orange-400/45 hover:text-orange-200"
						>
							Наступний →
						</button>
					</div>
				</div>
			</div>
		</section>
	)
}

export default Smi
