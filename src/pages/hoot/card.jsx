

import { useContext } from "react"
import { WalletContext } from "../../context/WalletContext"


export default function Card(){

    const {money} = useContext(WalletContext)

    return(
        <div className="hoot">
            <h1>Cardz</h1>  
            {money}
        </div>
    )

}