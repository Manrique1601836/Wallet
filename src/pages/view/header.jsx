
/** iconos del menu */
import { Menu } from 'lucide-react';
import { X } from 'lucide-react';

/** iconos de notificacion */
import { BellRing } from 'lucide-react';
import { BellOff } from 'lucide-react';

import { useState } from 'react';

import MenuBar from '../../components/menu/menu';

export default function Header(){

    const [ menu , serMenu ] = useState(false)
    const [ notificacion , setNotificacion ] = useState(false)

    return(
        <>
            <div className="header">
                <button className="menu" onClick={()=> serMenu(!menu)}>
                    { menu ? <X/> : <Menu/>}
                </button>

                <div className="centerTitle">
                    <h1> WALLET </h1>
                </div>

                <button className="newNot" onClick={()=> setNotificacion(!notificacion)}>
                    { notificacion ? <BellOff/> : <BellRing/> }
                </button>
            </div>

            { menu &&  <MenuBar/>}
        </>
    )
}