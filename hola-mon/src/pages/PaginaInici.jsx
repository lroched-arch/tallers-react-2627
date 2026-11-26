import { useState } from 'react'
import { Link } from 'react-router'
import Comptador from '../components/Comptador.jsx'
import Targeta from '../components/Targeta.jsx'

function PaginaInici() {
    const [comptador, setComptador] = useState(0)

    function canvia(delta) {
        setComptador((anterior) => anterior + delta)
    }

    function reinicia() {
        setComptador(0)
    }

        //funcions comptador
    function duplica(){
        setComptador ((anterior) => anterior*2)
    }
    function reinicia(){
        setComptador(0)
    }
    let missatge;
    if (comptador==0){
        missatge='Encara no has començat'
    }
    else if (comptador<0){
        missatge='Compte, vas enrere!'
    }
    else {
        missatge='Vas per bon camí!'
    }
    function canvia(delta){
        setComptador ((anterior) => anterior + delta)

    }

    function calculaTipus(comptador){
        if (comptador === 0) return 'info'
        if (comptador >0) return 'exit'
        if (comptador <0) return 'error'
        
    }

    return (
        <div className='flex flex-col items-center gap-4'>
        <Targeta titol='Comptador'>
            <Comptador tipus={calculaTipus(comptador)} valor={comptador} missatge={missatge} onCanvia={canvia} onDuplica={duplica} onReinicia={reinicia} etiqueta="Hola món!"/>
        </Targeta>

        <Link className='px-4 py-2 rounded-full bg-fuchsia-200 text-fuchsia-950 font-bold border border-fuchsia-900 hover:bg-fuchsia-300 transition-colors focus-visible:ring-2' to="/tasques">Ves a les tasques</Link>
        </div>
    )
}

export default PaginaInici