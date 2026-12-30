import {Link} from "react-router-dom";

const Header = () => {
    return (
        <header>
            <div className="container">
                <div className="grid header">
                    <div className="header__block">
                        <a className="logo text--uppercase" href="#about-me">Kilmatova</a>
                    </div>
                    <nav className="grid nav header__block">
                    </nav>
                    <nav className="grid header__block">
                        <div className="nav__links flex gap-3!">
                            <Link to={'#technologies'} className="transition whitespace-nowrap">[ Навыки ]</Link>
                            <Link to={'/#process'}  className="transition whitespace-nowrap">[ Процесс ]</Link>
                            <Link to={'/#portfolio'} className="transition whitespace-nowrap">[ Партфолио ]</Link>
                            <Link to={'/#cooperation'} className="transition whitespace-nowrap">[ Сотрудничество ]</Link>
                        </div>
                    </nav>
                </div>

                <div className="header mobile-menu" id="mobileMenu">
                    <nav className="header__block">
                        <a className="logo text--uppercase" href="#">Kilmatova</a>
                    </nav>
                    <div className="burger-menu" id="burgerBtn" aria-label="Меню">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <nav className="links--mobile">
                        <Link to={'/#hero'} className="transition whitespace-nowrap">[ Обо мне ]</Link>
                        <Link to={'/#technologies'} className="transition whitespace-nowrap">[ Навыки ]</Link>
                        <Link to={'/#process'}  className="transition whitespace-nowrap">[ Процесс ]</Link>
                        <Link to={'/#portfolio'} className="transition whitespace-nowrap">[ Партфолио ]</Link>
                        <Link to={'/#cooperation'} className="transition whitespace-nowrap">[ Сотрудничество ]</Link>
                        <Link to={'/#contacts'} className="transition whitespace-nowrap">[ Контакты ]</Link>
                    </nav>
                </div>
            </div>
        </header>
    )
}
export default Header