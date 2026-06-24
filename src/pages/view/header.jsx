
import { Menu } from 'lucide-react';
import { BellRing } from 'lucide-react';

export default function Header(){
    return(
        <div className="header">
            <div className="menu">
                <Menu/>
            </div>

            <div className="centerTitle">
                <h1>BILLETERA DIGITAL</h1>
            </div>

            <div className="newNot">
                <BellRing/>
            </div>
        </div>
    )
}