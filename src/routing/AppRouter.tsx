import { Link, Route, Routes, useLocation } from 'react-router-dom'
import { routeConfig } from './routeConfig.tsx'
import './app-router.scss'

function AppRouter() {
    const { pathname } = useLocation()

    return (
        <>
            <header className="site-header">
                <div className="site-header__inner page-shell">
                    <Link className="site-header__brand" to="/" aria-label="Алмаз Гимадиев — на главную">
                        <span className="site-header__name">Алмаз Гимадиев</span>
                        <span className="site-header__role">видеограф</span>
                    </Link>
                    <nav className="site-header__nav" aria-label="Основная навигация">
                        <Link
                            className={pathname === '/' ? 'site-header__link site-header__link_active' : 'site-header__link'}
                            to="/"
                        >
                            Главная
                        </Link>
                        <Link
                            className={pathname.startsWith('/portfolio') ? 'site-header__link site-header__link_active' : 'site-header__link'}
                            to="/portfolio"
                        >
                            Портфолио
                        </Link>
                        <Link
                            className={pathname === '/contacts' ? 'site-header__link site-header__link_active' : 'site-header__link'}
                            to="/contacts"
                        >
                            Контакты
                        </Link>
                    </nav>
                </div>
            </header>
            <Routes>
                {routeConfig.map((route) => (
                    <Route path={route.path} element={<route.element />} key={route.path} />
                ))}
            </Routes>
        </>
    )
}

export default AppRouter
