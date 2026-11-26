const URL_GOS = 'https://dog.ceo/api/breeds/image/random'

export async function obteGosAleatori(signal) {

    
    const resposta = await fetch(URL_GOS, {signal})

    if (!resposta.ok) {
      throw new Error(`Error HTTP ${resposta.status}`)
    }

    const dades = await resposta.json()

    if (typeof dades.message !== 'string' || dades.status!=='success'){
        throw new Error('Format de resposta inesperat')
    }

    return dades.message
    

}
