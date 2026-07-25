

import { useContext } from "react"
import { WalletContext } from "../../context/WalletContext"


export default function Card(){

    const {money} = useContext(WalletContext)

    return(
        <div className="hoot">
            <div className="hoot-card">
                <p>Saldo Actual</p>
                <h1>{money}</h1>
            </div>
        </div>
    )

}