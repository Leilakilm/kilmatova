import Separator from "../ui/Separator.jsx";

const KeyFeatures = ({data}) => {
    return (
        <section id={'case'}>
            <div className={'container main--border'}>
                <div className="case">
                    <div className="grid standard">
                        <div className="standard__block">
                            <h2 className={'mb-1'}>{'{ '}Техническая реализация{' }'}</h2>
                            <h5 className="mb-7 transition text--uppercase text--lavender">03 // СТЕК И АРХИТЕКТУРА</h5>
                            <p className={'fs-2'}>{data.detailed.technical_part}</p>
                        </div>
                        <div className="standard__block">
                            <h5 className="mb-5 transition text--uppercase">Technologies used</h5>
                            <div className="micrography">
                                {data.tools.map((t) => (
                                    <div key={t.name} className={'mb-3 flex flex-wrap justify-between gap-2 text--uppercase'}>
                                        <p className={'fs-1'} >{t.name}..........................</p>
                                        <p className={'fs-1'}>{t.percent} ///</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
                <Separator/>
            </div>
        </section>
    )
}
export default KeyFeatures

