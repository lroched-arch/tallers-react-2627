import { NavLink, Outlet } from 'react-router';
import { useState } from 'react';


function classeEnllac({ isActive }) {
  return isActive ? 'text-fuchsia-900 font-bold' : 'text-fuchsia-700'
}

function Layout() {
    const [fosc, setFosc]= useState(false);
        //funció dark
    function enfosquir(){
        setFosc (!fosc)
    }
  return (
    <div className={`min-h-screen flex flex-col ${fosc ? 'dark' : ''}`}>
      <header className='relative bg-fuchsia-300 p-4 flex flex-col items-center gap-4 '>
          <h1 className='text-5xl text-center font-extrabold'>Hola món!</h1>
          <nav  aria-label="Navegació principal" className='flex justify-center  items-center gap-8'>
            <NavLink className={classeEnllac} to="/" end>Inici</NavLink>
            <NavLink className={classeEnllac} to="/tasques">Tasques</NavLink>
            <NavLink className={classeEnllac} to="/sobre-mi">About</NavLink>
            <NavLink className={classeEnllac} to="/descobreix">Descobreix</NavLink>
          </nav>
          <div className='sm:absolute sm:top-8 sm:right-4'>
              <button onClick={enfosquir} className={`p-4 bg-white border border-fuchsia-900 rounded-full dark:bg-fuchsia-800 dark:text-white transition w-30 duration-200 `}>Llum/Fosc</button>
            <div className='flex flex-col lg:flex-row lg:items-start items-center gap-8'>
            </div>
          </div>
          
        </header>

      <main className={`flex-1 flex flex-col justify-center items-center p-4 dark:bg-fuchsia-900 `}>
        <Outlet />
      </main>

      <footer className='bg-fuchsia-300 text-center py-2'>React 19 · Vite 8 · Tailwind CSS 4</footer>
    </div>
  )
}

export default Layout