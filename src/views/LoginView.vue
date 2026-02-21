<template>
  <main class="login-bg">
    <form @submit.prevent="login" class="login-form">
      <h2 class="login-title">Iniciar Sesión</h2>
      <div class="login-group">
        <label for="username">Usuario</label>
        <input v-model="username" type="text" class="login-input" />
      </div>

      <div class="login-group">
        <label for="password">Contraseña</label>
        <input v-model="password" type="password" class="login-input" />
      </div>
      <div>
        <button class="login-btn">Ingresar</button>
      </div>
    </form>
  </main>
</template>
<script>
import { obtenerCredencialesFacade } from '@/clients/authClient'

export default {
  data() {
    return {
      username: null,
      password: null
    }
  },
  methods: {
    async login() {
      const response = await obtenerCredencialesFacade(
        this.username,
        this.password
      )
      localStorage.setItem('token', response.accessToken)
      localStorage.setItem('rol', response.role)
      localStorage.setItem('vencimiento', response.expiresAt)
      this.$router.push('/pacientes')
    }
  }
}
</script>
<style>
.login-bg {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-form {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 24px 0 rgba(21, 57, 91, 0.1);
  padding: 2.5rem 2.5rem 2rem 2.5rem;
  min-width: 340px;
  max-width: 350px;
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
}
.login-title {
  text-align: center;
  color: #15395b;
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1rem;
}
.login-group label {
  color: #15395b;
  font-size: 1.1rem;
  margin-bottom: 0.3rem;
  display: block;
}
.login-input {
  width: 100%;
  padding: 0.7rem;
  border: 2px solid #2196f3;
  border-radius: 10px;
  font-size: 1rem;
  margin-top: 0.2rem;
  background: #f8fafc;
  transition: border 0.2s;
}
.login-input:focus {
  border: 2px solid #15395b;
  outline: none;
}
.login-btn {
  margin-top: 1.2rem;
  background: #2196f3;
  color: #fff;
  font-size: 1.2rem;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  padding: 0.8rem;
  cursor: pointer;
  transition: background 0.2s;
  box-shadow: 2px 2px 2px #bdbdbd;
}
.login-btn:hover {
  background: #15395b;
}
</style>
