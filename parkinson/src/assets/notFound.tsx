import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <>
      <h1>404</h1>
      <p>Сторінку не знайдено.</p>
      <p>
        Перейти на <Link to="/">Головну</Link>
      </p>
    </>
  )
}

export default NotFoundPage
