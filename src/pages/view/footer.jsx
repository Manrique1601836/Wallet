
import { House } from 'lucide-react';
import { ChartNoAxesCombined } from 'lucide-react';
import { KeyboardMusic } from 'lucide-react';
import { UserRound } from 'lucide-react';

import Tranferir from '../../components/transferir/Tranferir';
import Aumentar from '../../components/Aumentar/Aumentar';

export default function Footer(){
    return(
        <div className="footer">

            <div className="button-hea">
                <Aumentar/>
                <Tranferir/>
            </div>

            <div className="button-foot">
                <div className="home">
                    <House/>
                    <p>Inicio</p>
                </div>

                <div className="Stads">
                    <ChartNoAxesCombined/>
                    <p>Estadisticas</p>
                </div>

                <div className="key">
                    <KeyboardMusic/>
                    <p>Tarjeta</p>
                </div>

                <div className="perfil">
                    <UserRound/>
                    <p>Perfil</p>
                </div>
            </div>

        </div>
    )
}