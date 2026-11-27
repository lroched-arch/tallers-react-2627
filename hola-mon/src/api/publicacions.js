const URL_PUBLICACIONS = 'https://jsonplaceholder.typicode.com/posts?_limit=6'

function adaptaPublicacio({ id, title, body }) {
  return {
    id,
    titol: title,
    cos: body,
  }
}

export async function obtePublicacions(signal) {
  const resposta = await fetch(URL_PUBLICACIONS, { signal })

  if (!resposta.ok) {
    throw new Error(`Error HTTP ${resposta.status}`)
  }

  const dades = await resposta.json()

  if (!Array.isArray(dades)) {
    throw new Error('Format de resposta inesperat')
  }

  return dades.map(adaptaPublicacio)
}