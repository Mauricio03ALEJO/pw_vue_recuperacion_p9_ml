<template>
  <div class="form-container">
    <h1 class="form-title">PACIENTE</h1>
    <div v-if="cargando" class="loading-message">
      Cargando datos del paciente...
    </div>
    <form v-if="!cargando" @submit.prevent="onSubmit">
      <label>Nombre</label>
      <input v-model="form.nombre" type="text" class="form-input" />

      <label>Apellido</label>
      <input v-model="form.apellido" type="text" class="form-input" />

      <label>Dirección</label>
      <input v-model="form.direccion" type="text" class="form-input" />

      <label>Fecha de Nacimiento</label>
      <div class="date-input-wrapper">
        <input v-model="form.fechaNacimiento" type="date" class="form-input" />
      </div>

      <button type="submit" class="form-button">Actualizar</button>
    </form>
  </div>
</template>

<script>
import { obtenerPacienteFacade } from '@/clients/consultorioClient'

export default {
  emits: ['actualizar'],
  props: {
    enlaceHipermedia: {
      type: String,
      default: null
    }
  },
  data() {
    return {
      form: {
        nombre: '',
        apellido: '',
        direccion: '',
        fechaNacimiento: ''
      },
      cargando: false
    }
  },
  watch: {
    enlaceHipermedia: {
      async handler(newVal) {
        if (newVal) {
          await this.cargarPaciente(newVal)
        }
      },
      immediate: true
    }
  },
  methods: {
    async cargarPaciente(url) {
      this.cargando = true
      try {
        const data = await obtenerPacienteFacade(url)
        this.form = {
          nombre: data.nombre || '',
          apellido: data.apellido || '',
          direccion: data.direccion || '',
          fechaNacimiento: data.fechaNacimiento || ''
        }
      } catch (error) {
        console.error('Error al cargar paciente:', error)
      } finally {
        this.cargando = false
      }
    },
    onSubmit() {
      this.$emit('actualizar', { ...this.form })
    }
  }
}
</script>

<style scoped>
.form-container {
  max-width: 500px;
  margin: 0 auto;
  padding: 2rem 1rem;
  background: #fff;
  border-radius: 12px;
}
.form-title {
  text-align: center;
  font-size: 2rem;
  font-weight: bold;
  color: #15395b;
  margin-bottom: 1.5rem;
}
label {
  display: block;
  margin-top: 1rem;
  color: #15395b;
  font-size: 1.2rem;
}
.form-input {
  width: 100%;
  padding: 0.7rem;
  border: 2px solid #15395b;
  border-radius: 12px;
  margin-top: 0.3rem;
  font-size: 1rem;
  box-sizing: border-box;
}
.date-input-wrapper {
  position: relative;
}
.icon-calendar {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1.5rem;
  color: #15395b;
  pointer-events: none;
}
.form-button {
  display: block;
  width: 70%;
  margin: 2rem auto 0 auto;
  padding: 0.8rem;
  background: #2196f3;
  color: #fff;
  font-size: 1.3rem;
  border: 2px solid #15395b;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s;
}
.form-button:hover {
  background: #1976d2;
}
.loading-message {
  text-align: center;
  color: #2196f3;
  font-size: 1.3rem;
  padding: 2rem;
}
</style>
