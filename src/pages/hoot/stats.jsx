
import { useContext , useEffect } from "react"

import { WalletContext } from "../../context/WalletContext"
export default function Stats(){

    const { movimientos } = useContext(WalletContext)

    return(
        <div className="hoot">
            <h1>Movimientos</h1>

            {movimientos.map((movimiento) => (
                <div key={movimiento.id}>
                    <p>Monto: {movimiento.monto}</p>
                    <p>Tipo: {movimiento.tipo}</p>
                    <p>Nombre: {movimiento.nombre}</p>
                    <p>Descripción: {movimiento.descripcion}</p>
                    <p>Fecha: {movimiento.fecha}</p>
                </div>
            ))} 


        </div>
    )

}