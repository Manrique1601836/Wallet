
/** iconos del menu */
// import { Menu } from 'lucide-react';
import { Moon } from 'lucide-react';
import { Sun } from 'lucide-react';
import { X } from 'lucide-react';

/** iconos de notificacion */
import { BellRing } from 'lucide-react';
import { BellOff } from 'lucide-react';

import { useState , useEffect } from 'react';

import MenuBar from '../../components/menu/menu';

export default function Header(){

    const [ mode , setMode ] = useState(false)
    const [ notificacion , setNotificacion ] = useState(false)

    useEffect(() => {
        if (mode) {
            document.body.classList.add("dark");
        } else {
            document.body.classList.remove("dark");
        }
    }, [mode]);

    return(
        <>
            <div className="header">
                <button className="menu" onClick={()=> setMode(!mode)}>
                    { mode ? <Moon/> : <Sun/>}
                </button>

                <div className="centerTitle">
                    <h1> WALLET </h1>
                </div>

                <button className="newNot" onClick={()=> setNotificacion(!notificacion)}>
                    { notificacion ? <BellOff/> : <BellRing/> }
                </button>
            </div>

            /**  notificacion */
            {/* { menu &&  <MenuBar/>} */}
        </>
    )
}