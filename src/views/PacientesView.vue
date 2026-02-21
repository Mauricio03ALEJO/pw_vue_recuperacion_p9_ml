<template>
  <h1 class="title">PACIENTES</h1>
  <TablaPacientes :pacientes="pacientes" @ver="verPaciente" />
  <FormularioPaciente
    :enlaceHipermedia="enlaceHipermedia"
    @actualizar="actualizarPaciente"
  />
</template>
<script>
import { listarTodosFacade } from '@/clients/consultorioClient'
import FormularioPaciente from '@/components/FormularioPaciente.vue'
import TablaPacientes from '@/components/TablaPacientes.vue'
export default {
  data() {
    return {
      pacientes: [],
      mensaje: '',
      enlaceHipermedia: null
    }
  },
  components: {
    FormularioPaciente,
    TablaPacientes
  },
  methods: {
    async obtenerDatos() {
      const resp = await listarTodosFacade('pacientes')
      if (Array.isArray(resp)) {
        this.pacientes = resp
        console.log(this.pacientes)
      } else if (resp && typeof resp === 'object') {
        this.pacientes = [resp]
      } else {
        this.pacientes = []
      }
      console.log(this.pacientes)
    },
    async actualizarPaciente(paciente) {
      console.log('Paciente a actualizar:', paciente)
      this.mensaje = 'Paciente actualizado correctamente'
      setTimeout(() => {
        this.mensaje = ''
      }, 3000)
    },
    verPaciente(paciente) {
      const link =
        paciente.links && paciente.links.find((l) => l.href === 'self')
      if (link && link.rel) {
        this.enlaceHipermedia = link.rel
      } else {
        this.mensaje = 'No se encontró enlace para consultar paciente'
      }
    }
  },
  async mounted() {
    this.obtenerDatos()
  }
}
</script>

<style>
.title {
  text-align: center;
  color: #15395b;
  font-size: 2rem;
  margin-bottom: 1.5rem;
  font-weight: bold;
}
</style>
