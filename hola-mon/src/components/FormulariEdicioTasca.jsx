import Boto from './Boto';
import Missatge from './Missatge';
import { useState } from 'react';
import { useTasques } from '../context/TasquesContext';


function FormulariEdicioTasca({tasca}){
    const[text, setText]=useState(tasca.text)
    const {editaTasca,enviant}=useTasques()
    const [error, setError] = useState('')

    async function envia(e){
        e.preventDefault()

        const net = text.trim()
        if (!net) {
            setError('El text no pot estar buit.')
            return
        }
         if (net === tasca.text) {
        setError('No has canviat res.')
        return}
        const ok = await editaTasca(tasca.id, net)

        if (ok) {                            
            setError('')
            }
           
    }
    
    function canviaText(e) {
            setText(e.target.value)
            if (error) setError('')
                
        }
    
      return(
        <form onSubmit={envia} noValidate className='w-full flex flex-col items-center gap-2'>
            <label htmlFor='edita-tasca'>Edita el text</label>
            <div id='error-edicio'>
                {error && <Missatge text={error} tipus="error" />}
            </div>
            <input 
                    className='w-full p-2 border rounded-md m-2 p-1 dark:bg-fuchsia-100' 
                    id='edita-tasca' 
                    type='text' 
                    
                    autoComplete='off' 
                    value={text}
                    maxLength={80}
                    onChange={canviaText}
                    aria-describedby={tasca.id}
                    aria-invalid={error ? 'true' : 'false'}/>
            <Boto type="submit" disabled={enviant}>Desa</Boto>
        </form>
      )
}

export default FormulariEdicioTasca