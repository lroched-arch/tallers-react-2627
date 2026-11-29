const URL_TASQUES='http://localhost:3001/tasques'

export async function obteTasques(signal) {
  const resposta = await fetch(URL_TASQUES, { signal })

  if (!resposta.ok) {
    throw new Error(`No s'han pogut carregar les tasques (${resposta.status}).`)
  }

  const dades = await resposta.json()

  if (!Array.isArray(dades)) {
    throw new Error("La resposta de l'API no té el format esperat.")
  }

  return dades
}

export async function creaTasca(text) {
  const resposta = await fetch(URL_TASQUES, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text, feta: false }),
  })

  if (!resposta.ok) {
    throw new Error(`No s'ha pogut crear la tasca (${resposta.status}).`)
  }

  return resposta.json()
}

export async function eliminaTasca(id) {
  const resposta = await fetch(`${URL_TASQUES}/${id}`, {
    method: 'DELETE',
  })

  if (!resposta.ok) {
    throw new Error(`No s'ha pogut eliminar la tasca (${resposta.status}).`)
  }
}

export async function actualitzaTasca(id, canvis) {
  const resposta = await fetch(`${URL_TASQUES}/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(canvis),
  })

  if (!resposta.ok) {
    throw new Error(`No s'ha pogut actualitzar la tasca (${resposta.status}).`)
  }

  return resposta.json()
}