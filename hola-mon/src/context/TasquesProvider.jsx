import { useState, useEffect } from "react";
import { TasquesContext } from "./TasquesContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

const CLAU_TASQUES='hola-mon.tasques.v1'
const TASQUES_INICIALS=[];

function esTascaValida(tasca) {
  return (
    tasca !== null &&
    typeof tasca === 'object' &&
    typeof tasca.id === 'string' &&
    typeof tasca.text === 'string' &&
    typeof tasca.feta === 'boolean'
  )
}

function esLlistaDeTasques(valor) {
  return Array.isArray(valor) && valor.every(esTascaValida)
}

function llegeixTasques(){
  const guardades=localStorage.getItem(CLAU_TASQUES);

  if (!guardades){
    return []
  }
  const dades = JSON.parse(guardades)
  return Array.isArray(dades) ? dades : []
}


function TasquesProvider({ children }) {
  const [tasques, setTasques] = useLocalStorage(
  CLAU_TASQUES, TASQUES_INICIALS, esLlistaDeTasques)

  useEffect(() => {
  localStorage.setItem(CLAU_TASQUES, JSON.stringify(tasques))
  }, 
  [tasques])

  function reiniciaTasques(){
    
    setTasques([])
  }

  function afegeixTasca(text) {
    const novaTasca = {
      id: crypto.randomUUID(),
      text,
      feta: false,
    }

    setTasques((anteriors) => [...anteriors, novaTasca])
  }

  function toggleTasca(id) {
    setTasques((anteriors) =>
      anteriors.map((tasca) =>
        tasca.id === id ? { ...tasca, feta: !tasca.feta } : tasca,
      ),
    )
  }

  function eliminaTasca(id) {
    setTasques((anteriors) => anteriors.filter((tasca) => tasca.id !== id))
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
    eliminaTasca,
    marcaCompletades,
    netejaFetes,
    llegeixTasques,
    reiniciaTasques,
  }

  return (
    <TasquesContext.Provider value={value}>
      {children}
    </TasquesContext.Provider>
  )
}

export default TasquesProvider;