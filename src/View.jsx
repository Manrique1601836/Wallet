import Header from "./pages/view/header";
import Footer from "./pages/view/footer";
import Hoot from "./pages/hoot/hoot";

import Saldo from "./components/verSaldo/Saldo";
import Movimientos from "./components/verMovimientos/Movimientos";

import { Outlet } from "react-router-dom";

export default function View(){
    return(
        <>
            <header>
                <Header/>
            </header>
            <main>
                <Outlet/>
            </main>
            <div className="botonesAction">
                <Saldo/>
                <Movimientos/>
            </div>
            <footer>
                <Footer/>
            </footer>
        </>
    )
}