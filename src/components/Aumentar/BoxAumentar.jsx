
import { X } from 'lucide-react';

export default function BoxAumentar({cerrar}){
    return(
        <div className="boxAumentar">
            <form action="" className="formAumentar">
                <button className='btnCerrar'
                    type='button'
                    onClick={cerrar}
                >
                    <X/>
                </button>

                <input type="number" required id='money-aum-day'
                    placeholder='monto'
                />

                <button type="submit" className='btnTransferir'>
                    Aumentar
                </button>
            </form>
        </div>
    )
}