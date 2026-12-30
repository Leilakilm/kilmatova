import Arrow from "../ui/Arrow.jsx";

const Ticket = ({id, url, title, description, tools}) => {

    return (
        <div className={'ticket h-full flex flex-col'}>
            <div className={'ticket__img mb-3'}>
                <div className="display__img">
                    <img src={`/src/assets/images/${url}`} className={'display__img'} alt={title}/>
                </div>
            </div>
            <div className={'ticket__content flex flex-col gap-7 flex-1'}>
                <div className={'flex-1'}>
                    <h3 className={'mb-1'}>{title}</h3>
                    <p className={'fs-1'}>{description}</p>
                </div>
                <div className="flex flex-col gap-7 justify-between mt-auto">
                    <div className="tools flex flex-wrap gap-3">
                        {tools.map((t, index) => (
                            <div className="tool" key={index}>{t}</div>
                        ))}
                    </div>
                    <div className="flex justify-between gap-2">
                        <a href="" className={'text--lavender'}>Смотреть проект</a>
                        <Arrow color={'text--lavender'}/>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Ticket