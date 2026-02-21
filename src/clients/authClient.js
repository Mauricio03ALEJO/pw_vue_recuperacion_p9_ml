import axios from 'axios'

const URL = 'http://localhost:8082/auth/token'

async function obtenerCredenciales(username, password) {
  const credenciales = axios
    .get(`${URL}?usuario=${username}&password=${password}`)
    .then((response) => response.data)

  return credenciales
}

export async function obtenerCredencialesFacade(username, password) {
  return await obtenerCredenciales(username, password)
}
