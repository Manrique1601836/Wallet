
import { useContext , useEffect } from "react"

import { WalletContext } from "../../context/WalletContext"
export default function Stats(){

    const { movimientos } = useContext(WalletContext)

    return(
        <div className="hoot">
            <div className="hoot-stats">
                <p>Movimientos</p>

                <ul>
                    {movimientos.map((movimiento) => (
                        <li key={movimiento.id}>
                            <p><strong>Monto: </strong>{movimiento.monto}</p>
                            <p><strong>Tipo: </strong> {movimiento.tipo}</p>
                            <p><strong>Nombre: </strong>{movimiento.nombre}</p>
                            <p><strong>Descripción: </strong>{movimiento.descripcion}</p>
                            <p><strong>Fecha: </strong>{movimiento.fecha}</p>
                        </li>
                    ))} 
                </ul>


            </div>
        </div>
    )

}