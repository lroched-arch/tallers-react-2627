import { useState, useEffect } from "react";
import { obtePublicacions } from "../../api/publicacions.js"; 
import Boto from '../Boto.jsx'
import { obtePersonatge } from "../../api/personatges.js";

function LlistaPersonatges(){
    const [personatges, setPersonatges] = useState([])
    const [carregant, setCarregant] = useState(true)
    const [error, setError] = useState('')
    const [recarregar, setRecarregar] = useState(0)
    const [cerca, setCerca]=useState('')

    useEffect(() => {
            const controlador = new AbortController()
    
            async function carrega() {
                setCarregant(true)
                setError('')
                try{
                  const dades = await obtePersonatge()
                    setPersonatges(dades)
                    
                } catch (err){
                    setError("No s'han pogut carregar personatges.")
                } finally {
                    setCarregant(false)
                }
            }
            carrega()
             return () => controlador.abort()
        }, [recarregar])
    
        function tornarARecarregar(){
            setRecarregar((anterior) => anterior + 1)
            setCerca('')

        }
    const personatgesFiltrats = personatges.filter((personatge) => personatge.estat.toLowerCase().includes(cerca.toLowerCase()))

    return(
        <>
        {carregant && <p>Carregant...</p>}
        <input 
            id='cerca' 
            type='text' 
            placeholder='Cerca per estat...'
            className='border rounded-md m-2 p-1 dark:bg-fuchsia-100' 
            value={cerca} 
            onChange={(e) => setCerca(e.target.value)}
                aria-label="Cerca personatges per estat"/>
        <ul className="grid gap-4 w-full sm:grid-cols-3">
            {personatgesFiltrats.map((personatge) => (
                <li key={personatge.id} className="flex flex-col gap-2 bg-fuchsia-50 border border-fuchsia-900 rounded-xl p-4">
                    <h3 className="text-center font-bold text-fuchsia-950 first-letter:uppercase">{personatge.nom}</h3>
                    <img className="text-sm text-fuchsia-900 first-letter:uppercase" alt={personatge.nom} src={personatge.imatge}/>
                    <p className="text-center text-sm text-fuchsia-900 first-letter:uppercase">{personatge.estat}</p>
                    <p className="text-center text-sm text-fuchsia-900 first-letter:uppercase">{personatge.origen}</p>
                </li>
            ))}
        </ul>
        <Boto onClick={tornarARecarregar}>
            {error ? 'Reintentar' : 'Torna a carregar'}</Boto>
        </>
        
    )
}

export default LlistaPersonatges