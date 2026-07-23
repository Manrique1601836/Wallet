
import { Eye } from 'lucide-react';
import { EyeOff } from 'lucide-react';
import { useState , useEffect, useContext } from 'react';
import { WalletContext } from '../../context/WalletContext';

export default function Saldo(){

    const [ eyes , setEyes ] = useState(false)
    const { money } = useContext(WalletContext)

    return(
        <button className='btnSal' onClick={() => setEyes(!eyes)}>
            {eyes ? <EyeOff/> : <Eye/>}
            {eyes ? <p>s/{Number(money)}</p>: <p>saldo</p>}
        </button>
    )
}
