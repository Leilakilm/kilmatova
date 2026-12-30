import Ticket from "../../Ticket.jsx";
import {tickets} from "../model/constant.js";

const Tickets = () => {
    return (<section id={'tickets'}>
            <div className="container main--border">
                <div className={'tickets'}>
                    <div className="grid standard">
                        {tickets.map((t) => (
                            <div className="standard__block" key={t.id}>
                                <Ticket
                                    id={t.id}
                                    url={t.url}
                                    title={t.title}
                                    description={t.description}
                                    tools={t.tools}/>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="grid standard separator">
                    <div className="standard__block"></div>
                    <div className="standard__block"></div>
                    <div className="standard__block"></div>
                </div>
            </div>
        </section>)
}
export default Tickets