import { useState, useEffect } from "react";
import {obteGosAleatori} from "../../api/gossos";
import Boto from '../Boto.jsx'


function GosAleatori(){
    const [gos, setGos] = useState('')
    const [carregant, setCarregant] = useState(true)
    const [error, setError] = useState('')
    const [recarregar, setRecarregar] = useState(0)

    useEffect(() => {
        const controlador = new AbortController()

        async function carrega() {
            setCarregant(true)
            setError('')
            try{
              const url = await obteGosAleatori(controlador.signal)
                setGos(url)
                
            } catch (err){
                if (err.name === 'AbortError') return
                setError("No s'ha pogut carregar el gos.")
            } finally {
              if(controlador.signal.aborted===false)
                setCarregant(false)
            }
        }
        carrega()
         return () => controlador.abort()
      }, [recarregar])

    const raca= gos.split('/')
    const pos=raca[4]


    return (
        <div className='flex flex-col items-center gap-4'>
          {carregant && <p>Carregant...</p>}

          {error && <p className='text-red-700'>{error}</p>}

          {!carregant && !error && (
            <img
              src={gos}
              alt="Foto aleatòria d'un gos"
              className='w-64 h-64 object-cover rounded-xl'
            />
            
          )}
        <p>Raça: {pos}</p>
        <Boto onClick={() => setRecarregar((anterior) => anterior + 1)} disabled={carregant}>
          Un altre gos
        </Boto>
      </div>
    )
}

export default GosAleatori;