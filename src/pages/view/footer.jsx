
import { House } from 'lucide-react';
import { ChartNoAxesCombined } from 'lucide-react';
import { KeyboardMusic } from 'lucide-react';
import { UserRound } from 'lucide-react';

import Tranferir from '../../components/transferir/Tranferir';
import Aumentar from '../../components/Aumentar/Aumentar';
import { NavLink } from 'react-router-dom';

export default function Footer(){
    return(
        <div className="footer">

            <div className="button-hea">
                
                <Aumentar/>
                <Tranferir/>

            </div>

            <div className="button-foot">
                <div className="home">
                    <NavLink to="/" className="home">
                        <House/>
                        {/* <p>Inicio</p> */}
                    </NavLink>
                </div>

                <div className="Stads">
                    <NavLink to="/estadisticas" className="home">
                        <ChartNoAxesCombined/>
                        {/* <p>Estadisticas</p> */}
                    </NavLink>
                </div>

                <div className="key">
                    <NavLink to="/tarjeta" className="home">
                        <KeyboardMusic/>
                        {/* <p>Tarjeta</p> */}
                    </NavLink>
                </div>

                <div className="perfil">
                    <NavLink to="/perfil" className="home">
                        <UserRound/>
                        {/* <p>Perfil</p> */}
                    </NavLink>
                </div>
            </div>



        </div>
    )
}