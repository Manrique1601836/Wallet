
import { createContext, useState , useEffect } from "react";

export const WalletContext = createContext();

export default function  WalletProvider({ children }){
    
    const [ money , setMoney ] = useState(5000)
    const [ movimientos , setMovimientos ] = useState([])


    useEffect(() => {
        // localStorage.clear()
        const saldoGuardado = localStorage.getItem("money");

        if (saldoGuardado !== null) {
            setMoney(Number(saldoGuardado));
        }
    }, []);

    useEffect( () => {
        localStorage.setItem("money", money)
    }, [money])


    useEffect(() => {
        console.log("actualizados")
        const datos = localStorage.getItem("movimientos");

        if (datos) {
            setMovimientos(JSON.parse(datos));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem(
            "movimientos",
            JSON.stringify(movimientos)
        );
    }, [movimientos]);

    return (
        <WalletContext.Provider
            value={{
                money,
                setMoney,
                movimientos,
                setMovimientos
            }}
        >

            { children }
        </WalletContext.Provider>
    )

} 