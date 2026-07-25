
import { CirclePlus } from 'lucide-react';
import { useContext, useState } from 'react';
import BoxAumentar from './BoxAumentar';


export default function Aumentar(){
    
    const[ aum , setAum] = useState(false)


    function AumentarSaldo(){

    }

    return(
        <>
            <button className='btn' onClick={() => setAum(!aum)}>
                <CirclePlus/>
                <p>Recargar</p>
            </button>

            {aum && <BoxAumentar cerrar={() => setAum(false)}/>}

        </>
    )
}
