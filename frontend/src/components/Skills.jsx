import Separator from "./cooperation/ui/Separator.jsx";

const Skills = () => {
    return (
        <section id="technologies">
            <div className="container main--border">
                <div className="technologies">
                    <div className="grid standard">
                        <div className="standard__block">
                            <div className="flex flex--description">
                                <div className="title-group">
                                    <h2 className="mb-1">{'{ '}Стек технологий{' }'}</h2>
                                    <h5 className="mb-7 transition text--uppercase text--mint‑turquoise">Навыки ///</h5>
                                </div>
                                <div className="description">
                                    <span>Вам не нужно собирать команду.Я сама разрабатываю дизайн, верстаю адаптивные
                                        интерфейсы на React и пишу бэкенд на Laravel. Это экономит ваше время, деньги и
                                        нервы, потому что за всё отвечаю я, а не три разных специалиста с разными
                                        сроками.</span>
                                </div>
                            </div>
                        </div>
                        <div className="standard__block">
                            <div className="flex flex-col justify-between gap-32 h-full">
                                <div>
                                    <div className={'mb-5'}>
                                        <h5 className={'mb-2'}>PHP / Laravel</h5>
                                        <div
                                            className={'progress-bar flex flex-wrap gap-2 justify-between items-center w-full'}>
                                            <div className={'scale'} style={{'--percent': '70%'}}></div>
                                            <h5 className={'percentages whitespace-nowrap shrink-0'}>[ 70% ]</h5>
                                        </div>
                                    </div>
                                    <div className={'mb-5'}>
                                        <h5 className={'mb-2'}>JavaScript / React</h5>
                                        <div
                                            className={'progress-bar flex-wrap gap-2 flex justify-between items-center w-full'}>
                                            <div className={'scale'} style={{'--percent': '50%'}}></div>
                                            <h5 className={'percentages whitespace-nowrap shrink-0'}>[ 100% ]</h5>
                                        </div>
                                    </div>
                                    <div>
                                        <h5 className={'mb-2'}>MySQL</h5>
                                        <div
                                            className={'progress-bar flex flex-wrap gap-2 justify-between items-center w-full'}>
                                            <div className={'scale'} style={{'--percent': '80%'}}></div>
                                            <h5 className={'percentages whitespace-nowrap shrink-0'}>[ 50% ]</h5>
                                        </div>
                                    </div>
                                </div>
                            <div className={'skills flex flex-wrap-reverse flex-row-reverse justify-start'}>
                                <div className={'skill'}>Figma</div>
                                <div className={'skill'}>Bootstrap</div>
                                <div className={'skill'}>TailwindCSS</div>
                                <div className={'skill'}>React</div>
                                <div className={'skill'}>JavaScript</div>
                                <div className={'skill'}>MySQL</div>
                                <div className={'skill'}>Laravel</div>
                                <div className={'skill'}>PHP</div>
                            </div>
                            </div>
                        </div>
                    </div>
                </div>
                <Separator />
            </div>
        </section>
    )
}
export default Skills