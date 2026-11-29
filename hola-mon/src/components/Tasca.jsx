import Boto from "./Boto";
import { useTasques } from "../context/TasquesContext";
import { Link } from "react-router";

function Tasca({tasca}){
    const { toggleTasca, eliminaTasca, enviant } = useTasques()
    return (
        <li className="my-4 flex justify-between items-center gap-4">
            <div className="flex items-center gap-2 min-w-0">
                <input className="mx-1" id={tasca.id} type="checkbox" disabled={enviant} checked={tasca.feta} onChange={()=>toggleTasca(tasca.id)}/> 
                <label className={`break-all ${tasca.feta ? 'line-through text-slate-400' : ''}`} htmlFor={tasca.id}> {tasca.text}</label>
            </div>
            <div className='flex gap-2'>
              <Link className='px-2 py-1 rounded border border-slate-900 bg-slate-200 hover:bg-slate-300 transition-colors focus-visible:ring-2' to={`/tasques/${tasca.id}`}>Detall</Link>
                <Boto disabled={enviant} variant="perill" aria-label={`Elimina ${tasca.text}`} onClick={()=>eliminaTasca(tasca.id)}>Elimina</Boto>
            </div>
            

        </li>
    )    
}

export default Tasca

// toggleTasca i eliminaTasca no vénen de les props.
// Les llegeixo del TasquesContext amb el hook useTasques().
// Qui les ha penjat allà és el TasquesProvider (a main.jsx).