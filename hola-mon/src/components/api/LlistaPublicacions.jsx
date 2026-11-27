import { useState, useEffect } from "react";
import { obtePublicacions } from "../../api/publicacions.js"; 
import Boto from '../Boto.jsx'


function LlistaPublicacions(){
    const [publicacions, setPublicacions] = useState([])
    const [carregant, setCarregant] = useState(true)
    const [error, setError] = useState('')
    const [recarregar, setRecarregar] = useState(0)

    useEffect(() => {
            const controlador = new AbortController()
    
            async function carrega() {
                setCarregant(true)
                setError('')
                try{
                  const dades = await obtePublicacions()
                    setPublicacions(dades)
                    
                } catch (err){
                    setError("No s'han pogut carregar les publicacions.")
                } finally {
                    setCarregant(false)
                }
                    
            }
    
            carrega()
    
             return () => controlador.abort()
        }, [recarregar])

    return(
        <div className='flex flex-col items-center gap-4 my-4'>
            {carregant && <p>Carregant...</p>}

            {error && <p className='text-red-700'>{error}</p>}
            {publicacions.length===0 && <p>No hi ha publicacions.</p>}

            {!carregant && !error && (
                <ul className="grid gap-4 w-full sm:grid-cols-2">
                    {publicacions.map((publicacio) => (
                        <li key={publicacio.id} className="flex flex-col gap-2 bg-fuchsia-50 border border-fuchsia-900 rounded-xl p-4">
                            <h3 className="font-bold text-fuchsia-950 first-letter:uppercase">{publicacio.titol}</h3>
                            <p className="text-sm text-fuchsia-900 first-letter:uppercase">{publicacio.cos}</p>
                        </li>
                    ))}
                </ul>
            )}
            <Boto onClick={() => setRecarregar((anterior) => anterior + 1)} disabled={carregant}>
            Torna a carregar </Boto>
                
        </div>
    )
}

export default LlistaPublicacions