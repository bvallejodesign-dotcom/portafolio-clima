<template>
  <div class="auth-page">
    <div class="auth-card card-elevated">
      <div class="auth-header">
        <span class="auth-icon">🌟</span>
        <h1>Crear cuenta</h1>
        <p>Únete para guardar tus ciudades favoritas</p>
      </div>

      <div class="auth-body">
        <transition name="fade">
          <div v-if="error" class="alert-error">⚠️ {{ error }}</div>
        </transition>

        <form @submit.prevent="handleRegister">
          <div class="form-fields">
            <div class="form-group">
              <label class="form-label">Nombre completo</label>
              <input v-model="name" class="form-input" type="text" placeholder="Tu nombre" :disabled="loading" required />
            </div>
            <div class="form-group">
              <label class="form-label">Correo electrónico</label>
              <input v-model="email" class="form-input" type="email" placeholder="tu@correo.com" :disabled="loading" autocomplete="email" required />
            </div>
            <div class="form-group">
              <label class="form-label">Contraseña</label>
              <input v-model="password" class="form-input" type="password" placeholder="Mínimo 4 caracteres" :disabled="loading" required />
            </div>

            <!-- Preferencias -->
            <div class="pref-row">
              <div class="form-group" style="flex:1">
                <label class="form-label">Unidad de temperatura</label>
                <div class="toggle-group">
                  <button type="button" :class="['toggle-btn', unit === 'C' && 'active']" @click="unit = 'C'">°C Celsius</button>
                  <button type="button" :class="['toggle-btn', unit === 'F' && 'active']" @click="unit = 'F'">°F Fahrenheit</button>
                </div>
              </div>
            </div>
          </div>

          <button class="btn-primary w-full" type="submit" :disabled="loading || !name || !email || !password">
            <span v-if="loading" class="spinner"></span>
            {{ loading ? 'Creando cuenta...' : 'Crear cuenta' }}
          </button>
        </form>

        <p class="auth-switch">
          ¿Ya tienes cuenta?
          <router-link to="/login">Inicia sesión</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'RegisterView',
  data() { return { name: '', email: '', password: '', unit: 'C' } },
  computed: { ...mapState('auth', ['loading', 'error']) },
  methods: {
    async handleRegister() {
      try {
        await this.$store.dispatch('auth/register', {
          name: this.name, email: this.email, password: this.password,
          preferences: { unit: this.unit, theme: 'dark' },
        })
        this.$router.push({ name: 'Home' })
      } catch { /* error ya en store */ }
    },
  },
}
</script>

<style scoped>
.auth-page {
  min-height: calc(100vh - 64px);
  display: flex; align-items: center; justify-content: center;
  padding: 2rem 1rem;
  background: radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.08) 0%, transparent 70%);
}
.auth-card { width: 100%; max-width: 420px; }
.auth-header { text-align: center; margin-bottom: 1.5rem; }
.auth-icon { font-size: 2.5rem; display: block; margin-bottom: 0.5rem; }
.auth-header h1 { font-size: 1.6rem; font-weight: 700; margin-bottom: 0.3rem; }
.auth-header p  { color: var(--text2); font-size: 0.9rem; }
.auth-body { display: flex; flex-direction: column; gap: 1rem; }
.form-fields { display: flex; flex-direction: column; gap: 0.9rem; margin-bottom: 1rem; }
.w-full { width: 100%; }

.pref-row { display: flex; gap: 1rem; }
.toggle-group { display: flex; gap: 0.5rem; }
.toggle-btn {
  flex: 1; padding: 0.6rem 0.8rem;
  background: var(--bg3); border: 1.5px solid var(--border);
  border-radius: 8px; color: var(--text2); font-family: var(--font-main);
  font-size: 0.85rem; cursor: pointer; transition: all 0.2s;
}
.toggle-btn.active { background: rgba(56,189,248,0.15); border-color: var(--accent); color: var(--accent); font-weight: 600; }
.auth-switch { text-align: center; font-size: 0.85rem; color: var(--text2); }
.auth-switch a { color: var(--accent); font-weight: 600; }
</style>
