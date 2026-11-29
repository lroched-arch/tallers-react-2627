import { useTasques } from '../context/TasquesContext.js';
import Targeta from '../components/Targeta.jsx';
import { Link, useNavigate, useParams } from 'react-router';
import Boto from '../components/Boto.jsx';
import FormulariEdicioTasca from '../components/FormulariEdicioTasca.jsx';
import { useState } from 'react';

function PaginaTasca(){
    const { id } = useParams()
    const navigate = useNavigate()
    const { tasques, recarregaTasques, error, carregant, toggleTasca, eliminaTascaApi, errorAccio, enviant } = useTasques()

    if (carregant) {
    return <p>Carregant tasques...</p>
    }
    
    if (error) {
        return (
        <div className='flex flex-col items-center gap-4'>
            <p className='text-red-700'>{error}</p>
            <Boto onClick={recarregaTasques}>Torna a provar</Boto>
        </div>
        )
    }
    const tasca = tasques.find((candidata) => candidata.id === id)

    
    if (!tasca) {
        return (
        <Targeta titol="Tasca no trobada">
            <p>No existeix cap tasca amb aquest identificador.</p>
            <Link to="/tasques">Torna a les tasques</Link>
        </Targeta>
        )
    }

    function elimina() {
        eliminaTascaApi(tasca.id)
        navigate('/tasques', { replace: true })
    }

    return (
        <div className='flex flex-col items-center gap-6'>
            <div className='flex flex-col items-center gap-4 bg-white border border-fuchsia-800 rounded-2xl shadow-2xl shadow-fuchsia-950 p-8 max-w-xl text-center dark:bg-fuchsia-200'>
                <h2 className={`text-3xl font-extrabold text-fuchsia-950 ${tasca.feta ? 'line-through text-slate-400' : ''}`}>
                {tasca.text}</h2>

                <p className={`px-3 py-1 rounded-full text-sm font-bold ${tasca.feta ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                Estat: {tasca.feta ? 'Feta' : 'Pendent'}</p>

                <FormulariEdicioTasca tasca={tasca} />                    

                {errorAccio && <p className='text-red-700'>{errorAccio}</p>}   

                <div className='flex gap-2'>
                    <Boto variant="secundari" onClick={() => toggleTasca(tasca.id)} disabled={enviant}>   
                        {tasca.feta ? 'Marca com a pendent' : 'Marca com a feta'}</Boto>
                    <Boto variant="perill" onClick={elimina} disabled={enviant}>Elimina</Boto>
                </div>
            </div>

            <Link className='px-4 py-2 rounded-full bg-fuchsia-200 text-fuchsia-950 font-bold border border-fuchsia-900 hover:bg-fuchsia-300 transition-colors focus-visible:ring-2'
                to="/tasques">Torna a les tasques</Link>
        </div>
    )
}

export default PaginaTasca

