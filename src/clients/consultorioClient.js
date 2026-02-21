import axios from 'axios'

const URL = 'http://localhost:8081/consultorio/api/v1.0/pacientes'
const TOKEN = localStorage.getItem('token')

async function listarTodos() {
  const response = axios
    .get(`${URL}`, {
      headers: {
        Authorization: `bearer ${TOKEN}`
      }
    })
    .then((response) => response.data)
  return response
}

async function agregar(paciente) {
  const response = axios.post(`${URL}`, paciente, {
    headers: {
      Authorization: `bearer ${TOKEN}`
    }
  })
  return response
}

async function obtenerPaciente(enlaceHipermedia) {
  const resp = await fetch(enlaceHipermedia, {
    headers: {
      Authorization: `bearer ${localStorage.getItem('token')}`
    }
  })
  if (resp.ok) {
    return await resp.json()
  }
  throw new Error('Error al obtener paciente')
}

export async function listarTodosFacade() {
  return await listarTodos()
}

export async function agregarFacade(paciente) {
  return await agregar(paciente)
}

export async function obtenerPacienteFacade(enlaceHipermedia) {
  return await obtenerPaciente(enlaceHipermedia)
}
