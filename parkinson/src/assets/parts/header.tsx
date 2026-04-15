import { useState } from 'react'

const navItems = [
	{ label: 'Про книгу', href: '#about' },
	{ label: 'Замовити', href: '#buy' }
]

function Header() {
	const [isMenuOpen, setIsMenuOpen] = useState(false)

	const handleMobileLinkClick = () => {
		setIsMenuOpen(false)
	}

	return (
		<header className="fixed inset-x-0 top-0 z-50 border-b border-stone-200/80 bg-[#f8f3ea]/88 backdrop-blur-md">
			<div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-4 lg:px-12">
				
				<nav className="hidden items-center gap-8 md:flex uppercase" aria-label="Основна навігація">
					{navItems.map((item) => (
						<a key={item.href} href={item.href} className="text-sm font-medium text-stone-700 transition hover:text-[#9f0a0d]">
							{item.label}
						</a>
					))}
				</nav>

					<a
						href="#buy"
						className="hidden rounded-xl bg-[#c10a0d] px-5 py-2.5 text-sm font-semibold uppercase text-white transition hover:bg-[#8f090b] hover:!text-white md:inline-flex"
					>
						Замовити книгу
					</a>
					<a
						href="#buy"
						className="rounded-lg bg-[#c10a0d] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#8f090b] hover:!text-white md:hidden"
					>
						Замовити
					</a>

					<button
						type="button"
						onClick={() => setIsMenuOpen((prev) => !prev)}
						className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-300 text-stone-700 md:hidden"
						aria-label={isMenuOpen ? 'Закрити меню' : 'Відкрити меню'}
						aria-expanded={isMenuOpen}
						aria-controls="mobile-menu"
					>
						<span className="sr-only">Меню</span>
						<svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
							{isMenuOpen ? (
								<path d="M6 6 18 18M18 6 6 18" strokeLinecap="round" />
							) : (
								<path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
							)}
						</svg>
					</button>
			</div>

			{isMenuOpen ? (
				<div id="mobile-menu" className="border-t border-stone-200 bg-[#f8f3ea] px-6 py-4 md:hidden">
					<nav className="flex flex-col gap-3" aria-label="Мобільна навігація">
						{navItems.map((item) => (
							<a
								key={item.href}
								href={item.href}
								onClick={handleMobileLinkClick}
								className="rounded-lg border border-stone-200 bg-white/70 px-3 py-2 text-sm font-medium text-stone-700"
							>
								{item.label}
							</a>
						))}
					</nav>
				</div>
			) : null}
		</header>
	)
}

export default Header
