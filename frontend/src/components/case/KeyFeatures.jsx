import Separator from "../ui/Separator.jsx";

const KeyFeatures = ({data}) => {
    return (
        <section id={'case'}>
            <div className={'container main--border'}>
                <div className="case">
                    <div className="grid standard">
                        <div className="standard__block">
                            <h2 className={'mb-1'}>{'{ '}Ключевые возможности{' }'}</h2>
                            <h5 className="mb-7 transition text--uppercase text--lavender">02 // ВОЗМОЖНОСТЬ И
                                ЛОГИКА</h5>
                            <p className={'fs-2'}>{data.detailed.key_part}</p>
                        </div>
                        <div className="standard__block">
                            <h5 className="mb-5 transition text--uppercase">Key features</h5>
                            <div className={'mb-5 progress-bar flex flex-wrap gap-5 items-center w-full'}>
                                <div className={'scale'} style={{'--percent': '70%'}}></div>
                                <div className={'percentages whitespace-nowrap shrink-0 flex flex-col'}>
                                    <span className={'text--uppercase fs-1'}>total 06</span>
                                </div>
                            </div>
                            <div className="flex flex-wrap gap-2 justify-between">
                                <div>
                                    {data.features.on.map((on) => (
                                        <p className={'text--uppercase fs-1 mb-3'}>[+] {on}</p>
                                    ))}
                                </div>
                                <div>
                                    {data.features.off.map((off) => (
                                        <p className={'text--uppercase fs-1 mb-3'}>[-] {off}</p>
                                    ))}
                                </div>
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

