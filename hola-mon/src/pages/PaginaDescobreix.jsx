import Targeta from "../components/Targeta";
import GosAleatori from "../components/api/GosAleatori";

function PaginaDescobreix() {
  return (
    <Targeta titol="Un gos aleatori">
      <GosAleatori />
    </Targeta>
  )
}

export default PaginaDescobreix