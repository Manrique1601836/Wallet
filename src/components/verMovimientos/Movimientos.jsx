
import { Logs } from 'lucide-react';
import { WalletContext } from '../../context/WalletContext';
import { useContext, useState } from 'react';


export default function Movimientos(){

    const [ eyeMov , setEyemov ] = useState(false);

    const { movimientos } = useContext(WalletContext)

    return(
        <>

            <button className='btnMov' onClick={() => setEyemov(!eyeMov)}>
                <Logs/>             
            </button>

            {  eyeMov ? (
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
            ) : (
                ""
            )}
        </>
    )
}