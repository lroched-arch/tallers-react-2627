import Targeta from "../components/Targeta";
import GosAleatori from "../components/api/GosAleatori";
import LlistaPublicacions from "../components/api/LlistaPublicacions";

function PaginaDescobreix() {
  return (
    <div className="flex flex-col gap-4">
      <Targeta titol="Un gos aleatori">
      <GosAleatori />
    </Targeta>

    <Targeta className="sm:w-3xl" titol="Publicacions remotes">
      <LlistaPublicacions/>
    </Targeta>
    </div>
    
  )
}

export default PaginaDescobreix