import Separator from "../ui/Separator.jsx";

const KeyFeatures = ({data}) => {
    return (
        <section id={'gallery'}>
            <div className={'container main--border'}>
                <div className="gallery">
                    <div className="grid standard">
                        <div className="standard__block">
                            <div className="flex flex--description">
                                <div className="title-group">
                                    <h2 className={'mb-1'}>{'{ '}Галерея проекта{' }'}</h2>
                                    <h5 className="mb-7 transition text--uppercase text--lavender">04 // СКРИНШОТЫ И
                                        ИНТЕРФЕЙСЫ </h5>
                                </div>
                                <div className="description">
                                <span>
                                    Основные разделы, типовые сценарии использования и детали интерфейса.
                                </span>
                                </div>
                            </div>
                        </div>
                        <div className="standard__block">
                        </div>
                        <div className="standard__block flex flex-col">
                            <h5 className="mb-5 transition text--uppercase">Gallery // Visual log</h5>
                            <div className="micrography micrography--gallery flex-1 flex items-center justify-center">
                                <svg width="28" height="28" viewBox="0 0 28 28" fill="none"
                                     xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M21.3269 2.06848C21.559 2.06848 21.7816 2.16067 21.9457 2.32476C22.1098 2.48886 22.2019 2.71142 22.2019 2.94348V21.1831C22.2019 21.4152 22.1098 21.6378 21.9457 21.8019C21.7816 21.966 21.559 22.0581 21.3269 22.0581H3.03711C2.80504 22.0581 2.58249 21.966 2.41839 21.8019C2.2543 21.6378 2.16211 21.4152 2.16211 21.1831V2.94348C2.16211 2.71142 2.2543 2.48886 2.41839 2.32476C2.58249 2.16067 2.80504 2.06848 3.03711 2.06848H21.3293H21.3269ZM3.91211 15.2751V20.3081H20.4543V14.6883L16.5319 12.0458L14.1018 14.0525L16.1003 15.7733L14.9593 17.0998L8.52628 11.564L3.91211 15.274V15.2751ZM3.91211 13.0293L7.99661 9.74632C8.1561 9.61817 8.35541 9.54988 8.55998 9.55329C8.76455 9.5567 8.96147 9.63159 9.11661 9.76498L12.7566 12.8963L15.9218 10.2818L16.0384 10.2001C16.1805 10.1175 16.3429 10.0765 16.5071 10.0819C16.6714 10.0872 16.8308 10.1387 16.9671 10.2305L20.4543 12.579V3.81731H3.91094V13.0293H3.91211Z"
                                        fill="#E4E4E4"/>
                                    <path
                                        d="M25.8396 6.55427V25.0576C25.8396 25.2897 25.7474 25.5122 25.5833 25.6763C25.4192 25.8404 25.1967 25.9326 24.9646 25.9326H6.22559V24.1826H24.0896V6.5531H25.8396V6.55427Z"
                                        fill="#E4E4E4"/>
                                </svg>
                            </div>
                        </div>
                    </div>
                    <Separator/>
                    <div className="grid standard">
                        <div className="standard__block">
                            <div className="gallery-bar ">
                                <div className="">
                                    <img src={`/src/assets/images/${data.url}`} className="display__img transition"
                                         alt={data.title}/>
                                </div>
                                <div className="">
                                    <img src={`/src/assets/images/${data.url}`} className="display__img transition"
                                         alt={data.title}/>
                                </div>
                                <div className="">
                                    <img src={`/src/assets/images/${data.url}`} className="display__img transition"
                                         alt={data.title}/>
                                </div>
                                <div className="">
                                    <img src={`/src/assets/images/${data.url}`} className="display__img transition"
                                         alt={data.title}/>
                                </div>
                                <div className="">
                                    <img src={`/src/assets/images/${data.url}`} className="display__img transition"
                                         alt={data.title}/>
                                </div>
                                <div className="">
                                    <img src={`/src/assets/images/${data.url}`} className="display__img transition"
                                         alt={data.title}/>
                                </div>
                            </div>
                        </div>
                    </div>
                    <Separator/>
                </div>
            </div>
        </section>
    )
}
export default KeyFeatures

