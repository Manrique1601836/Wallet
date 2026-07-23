
import { Logs } from 'lucide-react';
import { WalletContext } from '../../context/WalletContext';
import { useContext, useState } from 'react';

export default function Movimientos(){

    const [ eyeMov , setEyemov ] = useState(false);

    return(
        <button className='btnMov'>
            <Logs/>
        </button>
    )
}