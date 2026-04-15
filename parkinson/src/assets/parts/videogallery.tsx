import { useState } from 'react'

const videos = [
	{
		title: 'Linkin Park — Numb',
		videoId: 'kXYiU_JCYtU',
	},
	{
		title: 'Eminem — Without Me',
		videoId: 'YVkUvmDQ3HY',
	},
	{
		title: 'Gorillaz — Feel Good Inc.',
		videoId: 'HyHNuVaZJ-k',
	},
	{
		title: 'Beyoncé — Crazy In Love',
		videoId: 'ViwtNLUqkMY',
	},
]

function VideoGallery() {
	const [currentIndex, setCurrentIndex] = useState(0)

	const goPrev = () => {
		setCurrentIndex((prevIndex) => (prevIndex === 0 ? videos.length - 1 : prevIndex - 1))
	}

	const goNext = () => {
		setCurrentIndex((prevIndex) => (prevIndex === videos.length - 1 ? 0 : prevIndex + 1))
	}

	const currentVideo = videos[currentIndex]

	return (
		<section className="bg-neutral-950 px-6 py-20 text-white lg:px-12">
			<div className="mx-auto max-w-6xl">
				<h2 className="text-3xl font-bold leading-tight md:text-4xl">Відеокарусель</h2>

				<div className="mt-8 overflow-hidden rounded-2xl border border-zinc-700/80 bg-zinc-900/60 p-4 sm:p-6">
					<div className="relative aspect-video w-full overflow-hidden rounded-xl border border-zinc-700/80 bg-black">
						<iframe
							key={currentVideo.videoId}
							className="h-full w-full"
							src={`https://www.youtube.com/embed/${currentVideo.videoId}`}
							title={currentVideo.title}
							allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
							referrerPolicy="strict-origin-when-cross-origin"
							allowFullScreen
							loading="lazy"
						/>
					</div>

					<div className="mt-4 flex items-center justify-between gap-3">
						<button
							type="button"
							onClick={goPrev}
							className="rounded-lg border border-zinc-700/80 bg-zinc-950/60 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-orange-400/45 hover:text-orange-200"
						>
							← Попереднє
						</button>

						<p className="text-sm text-zinc-200">{currentVideo.title}</p>

						<button
							type="button"
							onClick={goNext}
							className="rounded-lg border border-zinc-700/80 bg-zinc-950/60 px-4 py-2 text-sm font-semibold text-zinc-100 transition hover:border-orange-400/45 hover:text-orange-200"
						>
							Наступне →
						</button>
					</div>
				</div>
			</div>
		</section>
	)
}

export default VideoGallery
