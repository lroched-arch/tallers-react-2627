import { Link } from 'react-router'

function PaginaSobre() {
  return (
    <div className='flex flex-col items-center gap-6'>
      <div className='flex flex-col gap-4 bg-white border border-fuchsia-800 rounded-2xl shadow-2xl shadow-fuchsia-950 p-8 max-w-xl dark:bg-fuchsia-200'>
        <h1 className='text-3xl font-extrabold text-fuchsia-950 text-center'>Sobre aquesta aplicació</h1>

        <p className='text-fuchsia-900 leading-relaxed'>
          <strong>Hola món!</strong> És una petita aplicació feta amb <strong>React</strong> durant
          els tallers de 2n de DAW a l'Institut Joaquim Mir.
        </p>

        <p className='text-fuchsia-900 leading-relaxed'>
          Ha anat creixent fitxa a fitxa: va començar sent un simple comptador i ara permet
          gestionar una llista de tasques. Pots afegir-les, marcar-les com a fetes, filtrar-les
          i eliminar-les. A més, es guarden al navegador, això que no es perden en recarregar.
        </p>

        <div className='bg-fuchsia-50 border border-fuchsia-900 rounded-xl p-4'>
          <h2 className='font-bold text-fuchsia-950 mb-2'>Tecnologies</h2>
          <ul className='flex flex-wrap gap-2'>
            <li className='px-3 py-1 rounded-full bg-fuchsia-200 text-fuchsia-950 text-sm'>React 19</li>
            <li className='px-3 py-1 rounded-full bg-fuchsia-200 text-fuchsia-950 text-sm'>Vite 8</li>
            <li className='px-3 py-1 rounded-full bg-fuchsia-200 text-fuchsia-950 text-sm'>Tailwind CSS 4</li>
            <li className='px-3 py-1 rounded-full bg-fuchsia-200 text-fuchsia-950 text-sm'>React Router</li>
          </ul>
        </div>
      </div>

      <Link
        className='px-4 py-2 rounded-full bg-fuchsia-200 text-fuchsia-950 font-bold border border-fuchsia-900 hover:bg-fuchsia-300 transition-colors focus-visible:ring-2'
        to="/tasques"
      >
        Ves a les tasques
      </Link>
    </div>
  )
}

export default PaginaSobre