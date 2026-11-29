import FiltreTasques from '../components/FiltreTasques.jsx';
import { useFiltreTasques } from '../context/FiltreTasquesContext.js';
import { useTasques } from '../context/TasquesContext.js';
import FormulariTasca from '../components/FormulariTasca.jsx'
import Boto from '../components/Boto.jsx';
import Targeta from '../components/Targeta.jsx';
import LlistaTasques from '../components/LlistaTasques.jsx';
import { Link } from 'react-router';



function PaginaTasques(){
    const {tasques, marcaCompletades,netejaFetes,reiniciaTasques, carregant, error, errorAccio} = useTasques();

    const { missatgeTasques, pendents, fetes } = useFiltreTasques()

    return (
        <div className='flex flex-col items-center gap-4'>
            {carregant && <p>Carregant...</p>}
            {error && <p className='text-red-700'>{error}</p>}
            {!carregant && !error && (
                <>
                    <Targeta titol='Tasques'>
                        <p className='text-lg font-black'>Total: {tasques.length}</p>
                    <FormulariTasca />
                    <p className='text-md'>{missatgeTasques}</p>
                    <div className='bg-fuchsia-50 border rounded-xl p-2 border-fuchsia-900'>
                    <p><strong>Tasques fetes:</strong> {fetes}  | <strong>Tasques pendents:</strong> {pendents}</p>
                    </div>
                    <FiltreTasques />
                    {errorAccio && <p className='text-red-700'>{errorAccio}</p>}
                    <LlistaTasques />
                    <div className='flex flex-col gap-2'>
                    <Boto variant='primari' disabled={pendents === 0} aria-label="Marca totes com a completades" onClick={marcaCompletades}>Marca totes com a fetes</Boto>
                    <Boto variant="perill" disabled={fetes === 0} aria-label="Elimina tasques completades" onClick={netejaFetes}>Elimina completades</Boto>
                    <Boto variant="perill" disabled={tasques.length === 0} aria-label="Elimina tasques completades" onClick={reiniciaTasques}>Buida la llista</Boto>
                    </div>
                    </Targeta>
                    <Link className='px-4 py-2 rounded-full bg-fuchsia-200 text-fuchsia-950 font-bold border border-fuchsia-900 hover:bg-fuchsia-300 transition-colors focus-visible:ring-2' to="/">Torna a l'inici</Link>
                </>
                )}
        </div>
        )
        
}
  
export default PaginaTasques