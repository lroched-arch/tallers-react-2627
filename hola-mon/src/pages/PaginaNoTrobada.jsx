import {Link} from 'react-router';

function PaginaNoTrobada(){
    return (
        <div className='flex flex-col items-center gap-4 bg-white border border-fuchsia-800 rounded-2xl shadow-2xl shadow-fuchsia-950 p-8 text-center dark:bg-fuchsia-200'>
            <p className='text-6xl font-extrabold text-fuchsia-300'>404</p>
            <h1 className='text-2xl font-bold text-fuchsia-950'>Pàgina no trobada</h1>
            <p className='text-fuchsia-900'>La pàgina que busques no existeix.</p>
            <Link className='px-4 py-2 rounded-full bg-fuchsia-200 text-fuchsia-950 font-bold border border-fuchsia-900 hover:bg-fuchsia-300 transition-colors focus-visible:ring-2' to="/">Torna a l'inici</Link>
        </div>

    )
}

export default PaginaNoTrobada