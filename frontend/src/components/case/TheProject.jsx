import Separator from "../ui/Separator.jsx";

const TheProject = ({data}) => {
    return (
        <section id={'case'}>
            <div className={'container main--border'}>
                <div className="case">
                    <div className="grid standard">
                        <div className="standard__block">
                            <div className="case--display mb-5">
                                <img src={`/src/assets/images/${data.url}`} className="display__img transition"
                                     alt={data.title}/>
                            </div>
                            <div className="flex justify-between gap-2 flex-wrap">
                                <h2 className={'mb-1'}>{data.title}</h2>
                                <span className={'text--secondary'}>{data.date} ///</span>
                            </div>
                            <p className={'mb-6 fs-2'}>{data.description}</p>
                            <div className="tools flex flex-wrap gap-3">
                                {data.tools.map((t, index) => (
                                    <div className="tool" key={index}>{typeof t === 'string' ? t : t.name}</div>
                                ))}
                            </div>
                        </div>
                        <div className="standard__block">
                            <h2 className={'mb-1'}>{'{ '}О проекте{' }'}</h2>
                            <h5 className="mb-7 transition text--uppercase text--lavender">01 // Суть и
                                назначение</h5>
                            <p className={'fs-2'}>{data.detailed.the_project_part}</p>
                        </div>
                    </div>
                </div>
                <Separator/>
            </div>
        </section>
    )
}
export default TheProject

