import Header from './parts/header'
import FirstScreen from './parts/first-screen'
import Footer from './parts/footer'
import Agitate from './parts/agitate'
import Solution from './parts/solution'
import WhyCritical from './parts/why-critical'
import FAQ from './parts/faq'
import ProductCard from './parts/product-card'

function HomePage() {
  return (
    <>
      <Header />
      <FirstScreen />
      <Agitate />
      <Solution />
      <WhyCritical />
      <FAQ />
      <ProductCard />
      <Footer />
    </>
  )
}

export default HomePage
