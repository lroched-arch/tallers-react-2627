const URL_PERSONATGE='https://rickandmortyapi.com/api/character'

function adaptaPersonatge({ id, name, status, species, image, origin }) {
  return {
    id,
    nom: name,
    estat: status,
    especie:species,
    imatge:image,
    origen:origin?.name ?? 'Desconegut'
  }
}

export async function obtePersonatge(signal){

    const resposta = await fetch(URL_PERSONATGE, {signal})

    if (!resposta.ok) {
      throw new Error(`Error HTTP ${resposta.status}`)
    }

    const dades = await resposta.json()

    if (!Array.isArray(dades.results)) {
    throw new Error('Format de resposta inesperat')
  }

    return dades.results.map(adaptaPersonatge)
    

}

