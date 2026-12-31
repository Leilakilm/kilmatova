import {useParams} from "react-router-dom";
import {tickets} from "../components/portfolio/tickets/model/constant.js";
import TheProject from "../components/case/TheProject.jsx";
import KeyFeatures from "../components/case/KeyFeatures.jsx";
import TechnologiesUsed from "../components/case/TechnologiesUsed.jsx";
import Gallery from "../components/case/Gallery.jsx";

const CasePage = () => {
    const {id} = useParams();

    const ticket = tickets.find((t) => String(t.id) === String(id));

    if (!ticket) {
        return (
            <div className="container main--border">
                <div className="grid standard">
                    <div className="standard__block">
                        Проект не найден
                    </div>
                    <div className="standard__block"></div>
                    <div className="standard__block"></div>
                </div>
            </div>
        )
    }
    return (
        <>
            <TheProject data={ticket}/>
            <KeyFeatures data={ticket}/>
            <TechnologiesUsed data={ticket}/>
            <Gallery data={ticket}/>
        </>
    )
}
export default CasePage