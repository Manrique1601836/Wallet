
import { Eye } from 'lucide-react';
import { EyeOff } from 'lucide-react';
import { useState } from 'react';

export default function Saldo(){

    const [ eyes , setEyes ] = useState(false)

    return(
        <button className='btnSal' onClick={() => setEyes(!eyes)}>
            {eyes ? <EyeOff/> : <Eye/>}
            <p>Saldo</p>
        </button>
    )
}