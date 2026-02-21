<template>
  <div class="app-bg">
    <header class="navbar">
      <nav>
        <router-link to="/login" class="nav-link">Login</router-link>
        <router-link to="/pacientes" class="nav-link">Pacientes</router-link>
      </nav>
    </header>
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<script></script>
<style scoped>
.app-bg {
  min-height: 100vh;
  background: linear-gradient(135deg, #e3f0ff 0%, #f9f9f9 100%);
}
.navbar {
  background: #15395b;
  padding: 1.2rem 0;
  box-shadow: 0 2px 8px rgba(21, 57, 91, 0.08);
  display: flex;
  justify-content: center;
  align-items: center;
}
nav {
  display: flex;
  gap: 2rem;
}
.nav-link {
  color: #fff;
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: 1px;
  padding: 0.5rem 1.2rem;
  border-radius: 8px;
  transition:
    background 0.2s,
    color 0.2s;
}
.nav-link.router-link-exact-active,
.nav-link:hover {
  background: #2196f3;
  color: #fff;
}
.main-content {
  max-width: 900px;
  margin: 2.5rem auto;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 4px 24px 0 rgba(21, 57, 91, 0.1);
  padding: 2.5rem 2rem 2rem 2rem;
  min-height: 70vh;
}
</style>
