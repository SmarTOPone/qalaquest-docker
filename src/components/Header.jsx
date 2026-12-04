import { NavLink } from 'react-router'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <span className="wordmark">Qala<span>Quest</span></span>
        <nav className="site-nav" aria-label="Основная навигация">
          <NavLink to="/" end>Квесты</NavLink>
          <NavLink to="/weather">Погода</NavLink>
          <NavLink to="/plans">Мои планы</NavLink>
        </nav>
      </div>
    </header>
  )
}
