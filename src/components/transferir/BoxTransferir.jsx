
import { X } from 'lucide-react';
import { useContext, useState } from 'react';
import { WalletContext } from '../../context/WalletContext';

export default function BoxTranferencia({cerrar}){

    const [ monto , setMonto ] = useState("");
    const [ nombre , setNombre ] = useState("");
    const [ descripcion , setDescripcion ] = useState("");

    const { setMovimientos } = useContext(WalletContext);
    const { setMoney } = useContext(WalletContext)


    function Transferir(e){
        e.preventDefault();
        
        const nuevoMovimiento = {
            id:Date.now(),
            monto: Number(monto),
            tipo: "salida",
            nombre,
            descripcion,
            fecha: new Date().toLocaleString()
        };

        console.log(nuevoMovimiento);
        
        setMoney(prev => prev - Number(monto))
        setMovimientos(prev => [ ... prev, nuevoMovimiento])

        setMonto(""),
        setNombre(""),
        setDescripcion("")

        cerrar();
        
    }


    return(
        <div className="boxTranferencia">
            <form action="" className="formTranferencia" onSubmit={Transferir}>
                <button className='btnCerrar'
                    type='button'
                    onClick={cerrar}
                >
                    <X/>
                </button>

                <input type="number" required id='money-day'
                    placeholder='monto'
                    value={monto}
                    onChange={ (e)=>setMonto(e.target.value) }
                />

                <input type="text" required id='name-day'
                    placeholder='nombre'
                    value={nombre}
                    onChange={(e)=>setNombre(e.target.value)}
                />

                <input type="text"  required id='descrip-day'
                    placeholder='descripcion'
                    value={descripcion}
                    onChange={(e)=> setDescripcion(e.target.value)}
                />

                <button type="submit" className='btnTransferir'>
                    Tranferir
                </button>
            </form>
        </div>
    )
}