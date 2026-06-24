
import { CirclePlus } from 'lucide-react';
import { useState } from 'react';
import BoxAumentar from './BoxAumentar';

export default function Aumentar(){
    
    const[ aum , setAum] = useState(false)

    return(
        <>
            <button className='btn' onClick={() => setAum(!aum)}>
                <CirclePlus/>
                <p>Agregar</p>
            </button>

            {aum && <BoxAumentar cerrar={() => setAum(false)}/>}

        </>
    )
}
