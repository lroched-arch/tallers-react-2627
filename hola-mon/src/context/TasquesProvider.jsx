import { useState, useEffect } from "react";
import { TasquesContext } from "./TasquesContext";
import { obteTasques, creaTasca, eliminaTasca as eliminaTascaApi,actualitzaTasca} from "../api/tasques";

function TasquesProvider({ children }) {
  const [tasques, setTasques] = useState([])
  const [carregant, setCarregant] = useState(true)
  const [error, setError] = useState('')
  const [recarregar, setRecarregar] = useState(0)
  const [enviant, setEnviant]=useState(false)
  const [errorAccio, setErrorAccio]=useState('')

  

  useEffect(() => {
      const controlador = new AbortController()

      async function carrega() {
        setCarregant(true)
        setError('')

        try {
          setTasques(await obteTasques(controlador.signal))
        } catch (err) {
          if (err.name === 'AbortError') return              // 1. ¿cancelada? → no hagas nada

          if (err.name === 'TypeError') {                    // 2. ¿sin conexión? → mensaje claro
            setError("No s'ha pogut connectar amb l'API. Comprova que npm run api estigui en marxa.")
          } else {                                           // 3. ¿otro error? → su mensaje
            setError(err.message)
          }
        } finally {
            if (!controlador.signal.aborted) {
              setCarregant(false)
          }
        }
      }

      carrega()

      return () => controlador.abort()
    }, [recarregar])

  function reiniciaTasques(){
    
    setTasques([])
  }

  async function afegeixTasca(text) {
    setEnviant(true)
    setErrorAccio('')

    try {
      const novaTasca = await creaTasca(text)
      setTasques((anteriors) => [...anteriors, novaTasca])
      return true
    } catch (err) {
      setErrorAccio(err.message)
      return false
    } finally {
      setEnviant(false)
    }
  }

  function recarregaTasques() {
    setRecarregar((anterior) => anterior + 1)   
  }

  async function toggleTasca(id) {
    const tasca = tasques.find((t) => t.id === id)
    setEnviant(true)
    setErrorAccio('')
    
    try{
      const actualitzada = await actualitzaTasca(id, { feta: !tasca.feta })
      setTasques((anteriors) =>
        anteriors.map((t) => (t.id === id ? actualitzada : t))
      )
      return true
    }catch(err) {
      setErrorAccio(err.message)
      return false
    } finally {
      setEnviant(false)
    }
    
  }

  async function eliminaTasca(id) {
    setEnviant(true)
    setErrorAccio('')

    try {
      await eliminaTascaApi(id)        
      setTasques((anteriors) => anteriors.filter((tasca) => tasca.id !== id))
      return true
    } catch (err) {
      setErrorAccio(err.message)
      return false
    } finally {
      setEnviant(false)
    }
  }

  async function editaTasca(id, text) {
        setEnviant(true)
        setErrorAccio('')
        
        try{
          const actualitzada = await actualitzaTasca(id, { text })
          setTasques((anteriors) =>
            anteriors.map((t) => (t.id === id ? actualitzada : t))
          )
          return true
        }catch(err) {
          setErrorAccio(err.message)
          return false
        } finally {
          setEnviant(false)
        }
        
      }

    //eliminar completadas
  function netejaFetes(){
    const llistanova=tasques.filter((tasca)=>!tasca.feta)
    setTasques(llistanova)
  }
  //Marca totes com a fetes
  function marcaCompletades(){
    const llistanova=tasques.map((tasca)=>({...tasca, feta:true}))
      setTasques(llistanova)
  }
  const value = {
    tasques,
    afegeixTasca,
    toggleTasca,
    eliminaTascaApi,
    marcaCompletades,
    netejaFetes,
    reiniciaTasques,
    recarregaTasques,
    carregant,
    error,
    enviant,
    errorAccio,
    eliminaTasca,
    editaTasca 
  }

  return (
    <TasquesContext.Provider value={value}>
      {children}
    </TasquesContext.Provider>
  )
}

export default TasquesProvider;