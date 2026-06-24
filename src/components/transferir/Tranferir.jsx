
import { ArrowLeftRight } from 'lucide-react';
import { useState } from 'react';

import BoxTranferencia from './BoxTransferir';

export default function Tranferir(){

    const[ yap , setYap ] = useState(false)

    return(
        <>
            <button className='btn' onClick={() => setYap(!yap)}>
            
                <ArrowLeftRight/>
                <p>Transferir</p>
            
            </button>

        {yap && <BoxTranferencia cerrar={() => setYap(false)} />}
        </>
    )
}