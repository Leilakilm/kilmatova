import {useCooperation} from "../model/useCooperation.jsx";
import Toast from "./Toast.jsx";
import Separator from "../../ui/Separator.jsx";

const Cooperation = () => {
    const {formData, errors, isLoading, generalError, toast, setToast, handleSubmit, handleChange} = useCooperation()

    return (<section id={'cooperation'}>
        <div className="container main--border">
            <div className="cooperation">
                <div className="grid standard">
                    <div className="standard__block">
                        <div className="flex flex--description">
                            <div className="title-group">
                                <h2 className="mb-1">{'{ '}Обсудим ваш проект?{' }'}</h2>
                                <h5 className="mb-7 transition text--uppercase text--primary-blue">Оставить заявку
                                    ///</h5>
                            </div>
                            <div className="description">
                                <span>Расскажите о задаче, и я предложу решение. Обсудим сроки, объём работы и стоимость без обязательств. Отвечу в течение дня.</span>
                            </div>
                        </div>
                    </div>
                    <div className="standard__block">
                        <h3>Контакт для связи</h3>
                        <form onSubmit={handleSubmit} className="form">
                            <div className="form__block">
                                <div>
                                    <label className="relative">
                                        <input placeholder="Ваше имя"
                                               className={`transition ${errors.name ? 'mb-1' : ''}`}
                                               type="text"
                                               name="name"
                                               value={formData.name}
                                               onChange={handleChange}/>
                                    </label>
                                    {errors.name && (
                                        <span className={'text--danger'}>{errors.name}</span>
                                    )}
                                </div>
                                <div>
                                    <label className="relative">
                                        <input placeholder="E-mail"
                                               className={`transition ${errors.email ? 'mb-1' : ''}`}
                                               type="email"
                                               name="email"
                                               value={formData.email}
                                               onChange={handleChange}/>
                                    </label>
                                    {errors.email && (
                                        <span className={'text--danger'}>{errors.email}</span>
                                    )}
                                </div>
                                <div>
                                    <label className={"relative"}>
                                        <span className="fs-2 secondary transition">Сообщение</span>
                                        <textarea placeholder="Какой он? ваш проект.."
                                                  className="transition"
                                                  name="message"
                                                  value={formData.message}
                                                  onChange={handleChange}></textarea>
                                    </label>
                                    {errors.message && (
                                        <span className={'text--danger'}>{errors.message}</span>
                                    )}
                                </div>
                                <div>
                                    <label className="flex flex-row! flex-wrap items-center gap-2 cursor-pointer ">
                                        <input
                                            type="checkbox"
                                            name="agree"
                                            className={`shrink-0 ${errors.agree ? 'mb-1' : ''}`}
                                            checked={formData.agree}
                                            onChange={handleChange}
                                        />
                                        <span className="secondary m-0 fs-2 text--secondary">
                                            Я согласен с{' '}
                                            <a href={'/privacy'} className="underline fs-2 opacity-90">
                                                правилами обработки персональных данных
                                            </a>
                                        </span>
                                    </label>
                                    {errors.agree && (
                                        <span className={'text--danger'}>{errors.agree}</span>
                                    )}
                                </div>
                            </div>
                            <button
                                className="btn transition text--primary-blue"
                                type="submit"
                                disabled={isLoading}
                            >
                                {isLoading ? 'Отправка...' : 'Отправить'}
                            </button>
                            {generalError && (
                                <span className={'text--danger'}>{generalError}</span>
                            )}
                        </form>
                        {toast && <Toast message={toast} onClose={() => setToast(null)} />}
                    </div>
                </div>
                <Separator />
            </div>
        </div>
    </section>)
}
export default Cooperation