import {Link} from "react-router-dom";
import {useEffect, useRef, useState} from "react";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const mobileMenuRef = useRef(null);

    const handleBurgerClick = (e) => {
        e.stopPropagation()
        setMenuOpen(prev => !prev)
    }

    const handleLinkClick = () => setMenuOpen(false);

    const handleHeaderClick = (e) => {
        if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
            setMenuOpen(false)
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Escape") setMenuOpen(false)
    };

    return (
        <header>
            <div className="container">
                <div className="grid header">
                    <div className="header__block">
                        <Link className="logo text--uppercase" to="/#about-me">Kilmatova</Link>
                    </div>
                    <nav className="grid nav header__block">
                    </nav>
                    <nav className="grid header__block">
                        <div className="nav__links flex gap-3!">
                            <Link to={'/#technologies'} className="transition whitespace-nowrap">[ Навыки ]</Link>
                            <Link to={'/#process'} className="transition whitespace-nowrap">[ Процесс ]</Link>
                            <Link to={'/#portfolio'} className="transition whitespace-nowrap">[ Партфолио ]</Link>
                            <Link to={'/#cooperation'} className="transition whitespace-nowrap">[ Сотрудничество
                                ]</Link>
                        </div>
                    </nav>
                </div>

                <div className={`header mobile-menu ${menuOpen ? 'open' : ''}`}
                     ref={mobileMenuRef}
                     id="mobileMenu">
                    <nav className="header__block">
                        <Link to={'/'} className="logo text--uppercase">Kilmatova</Link>
                    </nav>
                    <div className="burger-menu"
                         id="burgerBtn"
                         aria-label="Меню"
                         role="button"
                         aria-expanded={menuOpen}
                         onClick={handleBurgerClick}>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <nav className="links--mobile">
                        <Link onClick={handleLinkClick} to={'/#hero'} className="transition whitespace-nowrap">[ Обо мне ]</Link>
                        <Link onClick={handleLinkClick} to={'/#technologies'} className="transition whitespace-nowrap">[ Навыки ]</Link>
                        <Link onClick={handleLinkClick} to={'/#process'} className="transition whitespace-nowrap">[ Процесс ]</Link>
                        <Link onClick={handleLinkClick} to={'/#portfolio'} className="transition whitespace-nowrap">[ Партфолио ]</Link>
                        <Link onClick={handleLinkClick} to={'/#cooperation'} className="transition whitespace-nowrap">[ Сотрудничество ]</Link>
                        <Link onClick={handleLinkClick} to={'/#contacts'} className="transition whitespace-nowrap">[ Контакты ]</Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}
export default Header