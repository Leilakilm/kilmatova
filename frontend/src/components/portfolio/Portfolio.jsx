import Tickets from "./tickets/ui/Tickets.jsx";
import Separator from "../cooperation/ui/Separator.jsx";

const Portfolio = () => {
    return (
        <>
            <section id={'portfolio'}>
                <div className="container main--border">
                    <div className="portfolio">
                        <div className="grid standard">
                            <div className="standard__block">
                                <div className="flex flex--description">
                                    <div className="title-group">
                                        <h2 className="mb-1">{'{ '}Мои работы{' }'}</h2>
                                        <h5 className="mb-7 transition text--uppercase text--lavender">Партфолио
                                            ///</h5>
                                    </div>
                                    <div className="description">
                                        <span>Здесь собраны проекты, которые я сделала от идеи до запуска. Вёрстка, логика и адаптивность работают как единая система.</span>
                                    </div>
                                </div>
                            </div>
                            <div className="standard__block"></div>
                            <div className="standard__block">
                                <h5 className="mb-5 transition text--uppercase">Transparent workflow</h5>
                                <div className={'mb-5 progress-bar flex flex-wrap gap-5 items-center w-full'}>
                                    <div className={'scale'} style={{'--percent': '70%'}}></div>
                                    <div className={'percentages whitespace-nowrap shrink-0 flex flex-col'}>
                                        <span className={'text--uppercase fs-1'}>step-by-step</span>
                                        <span className={'text--uppercase fs-1'}>delivery</span>
                                    </div>
                                </div>
                                <p className={'text--uppercase fs-1'}>brief to launch....... 100% - 4.0</p>
                                <p className={'text--uppercase fs-1'}>revision.............. fixed ///</p>
                            </div>
                        </div>
                        <Separator />
                    </div>
                </div>
            </section>
            <Tickets/>
        </>
    )
}
export default Portfolio