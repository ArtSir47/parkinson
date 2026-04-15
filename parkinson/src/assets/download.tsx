import HeaderPage from './parts/header-page'
import Footer from './parts/footer'

function DownloadPage() {
  return (
    <>
        <HeaderPage />
        <section className="relative overflow-hidden bg-gradient-to-b from-neutral-50 to-white py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-[#c10a0d]/5 blur-3xl" />
                <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-orange-500/5 blur-3xl" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-2xl text-center">
                {/* Celebration Icon */}
                <div className="mb-8 flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 animate-pulse rounded-full bg-[#c10a0d]/10 blur-lg" />
                        <svg className="relative h-16 w-16 text-[#c10a0d]" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                        </svg>
                    </div>
                </div>

                <h1 className="mb-4 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
                    Вітаємо! 🎉
                </h1>
                
                <p className="mb-10 text-lg text-gray-600 md:text-xl">
                    Ви можете завантажити книгу за посиланням нижче. Якщо у вас виникли проблеми з завантаженням, будь ласка, <a href="mailto:example@example.com" className="font-semibold text-[#c10a0d] hover:underline">зв'яжіться з нами</a>.
                </p>

                <a
                    href="https://stalevi-book.com/wp-content/uploads/2026/04/Lima-online.epub"
                    download="Lima-Perekhrystya.epub"
                    className="inline-flex items-center gap-3 mt-8 rounded-lg bg-gradient-to-r from-[#c10a0d] to-red-600 px-8 py-4 text-white font-semibold text-base transition hover:from-red-700 hover:to-red-800 shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Завантажити книгу
                </a>
            </div>
        </section>
        <Footer />
    </>
  )
}

export default DownloadPage
