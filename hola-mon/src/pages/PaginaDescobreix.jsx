import Targeta from "../components/Targeta";
import GosAleatori from "../components/api/GosAleatori";
import LlistaPublicacions from "../components/api/LlistaPublicacions";
import LlistaPersonatges from "../components/api/LlistaPersonatges";
function PaginaDescobreix() {
  return (
    <div className="flex flex-col gap-4 items-center">
      <Targeta titol="Un gos aleatori">
      <GosAleatori />
    </Targeta>

    <Targeta className="sm:w-3xl" titol="Publicacions remotes">
      <LlistaPublicacions/>
    </Targeta>
    <Targeta titol="Personatges de Rick and Morty">
      <LlistaPersonatges />
    </Targeta>
    </div>
    
  )
}

export default PaginaDescobreix