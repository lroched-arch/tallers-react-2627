function Targeta({titol, children, className ='sm:w-auto'}){


    return (
        <div className={`${className} flex flex-col my-4 gap-4 justify-start items-center bg-white border p-4  border-fuchsia-800 rounded-2xl shadow-2xl shadow-fuchsia-950 w-auto  dark:bg-fuchsia-200 dark:shadow-fuchsia-50 transition duration-200` }>
            <h1 className={`text-center text-3xl sm:text-5xl font-bold dark:text-fuchsia-950 transition duration-200` }>
            {titol}
            </h1>
            {children}
        </div>
    )
}

export default Targeta