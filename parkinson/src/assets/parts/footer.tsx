function Footer() {
	const year = new Date().getFullYear()

	return (
		<footer className="border-t border-zinc-800 bg-neutral-950 px-6 py-6 text-center text-sm text-zinc-400 lg:px-12">
			<p>© {year} Ми публікуємо книги, які змінюють кут зору. 2026. Всі права захищені.</p>
		</footer>
	)
}

export default Footer
