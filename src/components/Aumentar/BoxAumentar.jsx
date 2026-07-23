
import { X } from 'lucide-react';
import { WalletContext } from '../../context/WalletContext';
import { useContext, useState } from 'react';

export default function BoxAumentar({cerrar}){

    const [aum , setAum] = useState("")

    const { setMovimientos } = useContext(WalletContext);
    const { setMoney } = useContext(WalletContext)


    function Aumentar(e){
        e.preventDefault();

        const nuevoAumento = {
            id:Date.now(),
            monto: Number(aum),
            tipo: "ingreso",
            nombre: "salgo ingresado",
            descripcion: "salgo ingresado",
            fecha: new Date().toLocaleString()
        };

        console.log(nuevoAumento)

        setMoney(prev => prev + Number(aum))
        setMovimientos(prev => [...prev,nuevoAumento])

        setAum(""),
        cerrar()
    }

    return(
        <div className="boxAumentar">
            <form onSubmit={Aumentar} action="" className="formAumentar">
                <button className='btnCerrar'
                    type='button'
                    onClick={cerrar}
                >
                    <X/>
                </button>

                <input type="number" required id='money-aum-day'
                    placeholder='monto'
                    value={aum}
                    onChange={(e)=>setAum(e.target.value)}
                />

                <button type="submit" className='btnTransferir'>
                    Aumentar
                </button>
            </form>
        </div>
    )
}