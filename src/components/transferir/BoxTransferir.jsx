
import { X } from 'lucide-react';

export default function BoxTranferencia({cerrar}){
    return(
        <div className="boxTranferencia">
            <form action="" className="formTranferencia">
                <button className='btnCerrar'
                    type='button'
                    onClick={cerrar}
                >
                    <X/>
                </button>

                <input type="number" required id='money-day'
                    placeholder='monto'
                />

                <input type="text" required id='name-day'
                    placeholder='nombre'
                />

                <button type="submit" className='btnTransferir'>
                    Tranferir
                </button>
            </form>
        </div>
    )
}