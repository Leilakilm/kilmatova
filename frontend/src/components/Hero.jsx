import leila from "../assets/images/LeilaKilm.avif"
import Separator from "./ui/Separator.jsx";
import {Link} from "react-router-dom";
import Arrow from "./ui/Arrow.jsx";

const Hero = () => {
    return (
        <section id="about-me">
            <div className="container main--border">
                <div className="about-me">
                    <div className="grid standard">
                        <div className="standard__block d-flex">
                            <p className={'mb-3'}>Full-Stack разработчик Laravel · React</p>
                            <Arrow to={'/#cooperation'}/>
                        </div>
                        <div className="standard__block display">
                            <img src={leila} className="display__img transition" alt="leila"/>
                        </div>
                        <div className="standard__block relative">
                            <div className="title-group">
                                <h2 className="mb-1">{'{ '}Обо мне{' }'}</h2>
                                <h5 className="mb-7 transition text--uppercase text--primary-blue">Мой путь ///</h5>
                            </div>
                            <p className="mb-5">Я пришла в IT осознанно: писала свои проекты, изучала стек. Проходила
                                практику в
                                «Р.О.С.КОМТЕХ» – работала в команде над реальными задачами, видела, как строится
                                разработка в крупной компании, и училась взаимодействовать с другими специалистами.</p>
                            <p>Сейчас продолжаю углубляться в Laravel, осваиваю новые подходы и работаю над
                                собственными проектами, чтобы делать сайты ещё надёжнее и удобнее.</p>
                                <Link to={"/#cooperation"} className="btn transition">Обсудить проект</Link>
                        </div>
                        <div className="standard__block flex flex--description">
                            <div className="mb-1">
                                <h1 className="mb-3">Лейла Кильматова</h1>
                                <h3 className="text--primary-blue">Сайты под ключ:</h3>
                                <h3 className="text--primary-blue"> от дизайна до бэкенда</h3>
                            </div>
                            <div className="description">
                                <span>Мой подход: работаю прозрачно и поэтапно, всегда на связи с клиентом и довожу
                                    проекты до запуска. После сдачи сайта поддержка 14 дней бесплатно</span>
                            </div>
                        </div>
                    </div>
                </div>
                <Separator />
            </div>
        </section>
    )
}
export default Hero