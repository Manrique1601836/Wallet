
import Luffy  from "../../assets/luffy.jpeg"

export default function Profile(){

    return(
        <div className="hoot">
            <div className="hoot-profile">
                <p>Perfil</p>
                <div className="perfil">
                    <img src={Luffy} alt="luffy" className="img-luffy"/>
                    <div className="perfil-descripcion">
                        <p><strong>Monkey D. Luffy</strong></p>
                        <p>20 AÑOS</p>
                        <p><strong>Rey Pirata</strong></p>
                    </div>
                </div>
            </div>
        </div>
    )

}