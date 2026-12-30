import {Link} from "react-router-dom";

const Footer = () => {
    return (
        <footer id="contacts">
            <div className="container main--border">
                <div className="contacts">
                    <div className="grid standard">
                        <div className="standard__block">
                            <div className="flex flex--description">
                                <div className="title-group">
                                    <h2 className="mb-1">{'{ '}Контакты{' }'}</h2>
                                    <h5 className="mb-7 transition text--uppercase text--mint‑turquoise">Обсудить
                                        проект ///</h5>
                                </div>
                                <div className="description">
                                    <span>Всегда на связи. Напишите и я с радостью помогу с вашим проектом.</span>
                                </div>
                            </div>
                        </div>
                        <div className="standard__block">
                            <h3 className={'mb-6 text--mint‑turquoise'}>Страницы</h3>
                            <div className="mb-6">
                                <Link to={'/#hero'} className="transition mb-1 d-block fs-2">Обо мне</Link>
                                <Link to={'/#technologies'} className="transition mb-1 d-block fs-2">Навыки</Link>
                                <Link to={'/#process'} className="transition mb-1 d-block fs-2">Процесс</Link>
                                <Link to={'/#portfolio'} className="transition mb-1 d-block fs-2">Партфолио</Link>
                                <Link to={'/#cooperation'} className="transition mb-1 d-block fs-2">Сотрудничество</Link>
                                <Link to={'/#contacts'} className="transition mb-1 d-block fs-2">Контакты</Link>
                            </div>
                        </div>
                        <div className="standard__block">
                            <div className="mb-5">
                                <h5 className="mb-1 fs-1 text--mint‑turquoise">Github</h5>
                                <a className={'transition fs-2'} href="https://github.com/leilakilm">leilaKilm</a>
                            </div>
                            <div className="mb-5">
                                <h5 className="mb-1 fs-1 text--mint‑turquoise">Email</h5>
                                <a className={'transition fs-2'}
                                   href="mailto:leilakilm@mail.ru">leilakilm@mail.ru</a>
                            </div>
                            <div>
                                <h5 className="mb-1 fs-1 text--mint‑turquoise">Phone</h5>
                                <a className={'transition fs-2'} href="tel:+79196000335">+7 919 600-03-35</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
export default Footer