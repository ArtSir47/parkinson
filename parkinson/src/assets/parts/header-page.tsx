import { useState } from 'react'

const navItems = [
    { label: 'На головну', href: '/' }
]

function HeaderPage() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const handleMobileLinkClick = () => {
        setIsMenuOpen(false)
    }

    return (
        <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/70 bg-neutral-950/85 backdrop-blur-md">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 lg:px-12">
                
                <nav className="hidden items-center gap-8 md:flex uppercase" aria-label="Основна навігація">
                    {navItems.map((item) => (
                        <a key={item.href} href={item.href} className="text-sm font-medium text-zinc-200 transition hover:text-white">
                            {item.label}
                        </a>
                    ))}
                </nav>
            </div>

            {isMenuOpen ? (
                <div id="mobile-menu" className="border-t border-zinc-800 bg-neutral-950 px-6 py-4 md:hidden">
                    <nav className="flex flex-col gap-3" aria-label="Мобільна навігація">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={handleMobileLinkClick}
                                className="rounded-lg border border-zinc-800 px-3 py-2 text-sm font-medium text-zinc-100"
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

export default HeaderPage
