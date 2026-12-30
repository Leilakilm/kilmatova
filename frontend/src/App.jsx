import {BrowserRouter, Routes, Route} from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";
import MainPage from "./pages/MainPage.jsx";
import Privacy from "./pages/Privacy.jsx";

function App() {

    return (
        <BrowserRouter>
            <Routes>
                <Route path={'/'} element={<MainLayout />}>
                    <Route index element={<MainPage />}/>
                    <Route path={'/privacy'} element={<Privacy />}/>
                    {/*<Route path={`/portfolio/${id}`} element={'PortfolioPage'}/>*/}
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
