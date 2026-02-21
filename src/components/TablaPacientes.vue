<template>
  <table class="tabla-pacientes">
    <thead>
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Apellido</th>
        <th>Fecha de Nacimiento</th>
        <th>Acción</th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="(paciente, idx) in pacientes"
        :key="paciente.apellido + paciente.nombre + idx"
      >
        <td>{{ idx + 1 }}</td>
        <td>{{ paciente.nombre }}</td>
        <td>{{ paciente.apellido }}</td>
        <td>{{ paciente.fechaNacimiento }}</td>
        <td>
          <button class="btn-ver" @click="$emit('ver', paciente)">Ver</button>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script>
export default {
  props: {
    pacientes: {
      type: Array,
      required: true
    }
  },
  emits: ['ver']
}
</script>

<style scoped>
.tabla-pacientes {
  width: 100%;
  border-collapse: collapse;
  margin: 2rem auto;
  font-size: 1.2rem;
  background: #fff;
}
.tabla-pacientes th,
.tabla-pacientes td {
  border: 2px solid #15395b;
  padding: 0.7rem 1rem;
  text-align: center;
  color: #5a7ca7;
}
.tabla-pacientes th {
  background: #f8fafc;
  color: #15395b;
  font-size: 1.3rem;
  font-weight: bold;
}
.btn-ver {
  background: #e53935;
  color: #fff;
  border: none;
  border-radius: 8px;
  padding: 0.5rem 1.5rem;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  box-shadow: 2px 2px 2px #bdbdbd;
  transition: background 0.2s;
}
.btn-ver:hover {
  background: #b71c1c;
}
</style>
