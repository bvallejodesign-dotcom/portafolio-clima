<template>
  <div class="auth-page">
    <div class="auth-card card-elevated">
      <div class="auth-header">
        <span class="auth-icon">🔐</span>
        <h1>Bienvenido de vuelta</h1>
        <p>Ingresa a tu cuenta de ClimaApp</p>
      </div>

      <div class="auth-body">
        <transition name="fade">
          <div v-if="error" class="alert-error">⚠️ {{ error }}</div>
        </transition>

        <!-- Demo hint -->
        <div class="demo-hint">
          <span>👥</span>
          <div>
            <strong>Usuarios de prueba:</strong>
            <span
              v-for="u in demoUsers"
              :key="u.email"
              class="demo-user"
              @click="fillDemo(u)"
            >{{ u.label }}</span>
          </div>
        </div>

        <form @submit.prevent="handleLogin">
          <div class="form-fields">
            <div class="form-group">
              <label class="form-label">Correo electrónico</label>
              <input
                v-model="email"
                class="form-input"
                type="email"
                placeholder="tu@correo.com"
                :disabled="loading"
                autocomplete="email"
                required
              />
            </div>
            <div class="form-group">
              <label class="form-label">Contraseña</label>
              <input
                v-model="password"
                class="form-input"
                type="password"
                placeholder="••••••••"
                :disabled="loading"
                autocomplete="current-password"
                required
              />
            </div>
          </div>

          <button class="btn-primary w-full" type="submit" :disabled="loading || !email || !password">
            <span v-if="loading" class="spinner"></span>
            {{ loading ? 'Ingresando...' : 'Ingresar' }}
          </button>
        </form>

        <p class="auth-switch">
          ¿No tienes cuenta?
          <router-link to="/registro">Regístrate gratis</router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  name: 'LoginView',
  data() {
    return {
      email: '',
      password: '',
      demoUsers: [
        { label: 'María (°C)', email: 'maria@ejemplo.com', password: '1234' },
        { label: 'Carlos (°F)', email: 'carlos@ejemplo.com', password: '1234' },
        { label: 'Ana', email: 'ana@ejemplo.com', password: '1234' },
      ],
    }
  },
  computed: {
    ...mapState('auth', ['loading', 'error']),
  },
  methods: {
    fillDemo(u) { this.email = u.email; this.password = u.password },
    async handleLogin() {
      try {
        await this.$store.dispatch('auth/login', { email: this.email, password: this.password })
        const redirect = this.$route.query.redirect || '/'
        this.$router.push(redirect)
      } catch { /* error ya en store */ }
    },
  },
}
</script>

<style scoped>
.auth-page {
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem 1rem;
  background: radial-gradient(ellipse at 50% 0%, rgba(56,189,248,0.08) 0%, transparent 70%);
}
.auth-card { width: 100%; max-width: 420px; }
.auth-header { text-align: center; margin-bottom: 1.5rem; }
.auth-icon { font-size: 2.5rem; display: block; margin-bottom: 0.5rem; }
.auth-header h1 { font-size: 1.6rem; font-weight: 700; margin-bottom: 0.3rem; }
.auth-header p  { color: var(--text2); font-size: 0.9rem; }
.auth-body { display: flex; flex-direction: column; gap: 1rem; }

.demo-hint {
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  padding: 0.75rem 1rem;
  background: rgba(56,189,248,0.06);
  border: 1px solid rgba(56,189,248,0.2);
  border-radius: 10px;
  font-size: 0.82rem;
  color: var(--text2);
}
.demo-user {
  display: inline-block;
  margin-left: 0.4rem;
  padding: 0.15rem 0.5rem;
  background: rgba(56,189,248,0.12);
  border: 1px solid rgba(56,189,248,0.25);
  border-radius: 6px;
  color: var(--accent);
  cursor: pointer;
  transition: background 0.2s;
}
.demo-user:hover { background: rgba(56,189,248,0.22); }

.form-fields { display: flex; flex-direction: column; gap: 0.9rem; margin-bottom: 1rem; }
.w-full { width: 100%; }

.auth-switch { text-align: center; font-size: 0.85rem; color: var(--text2); }
.auth-switch a { color: var(--accent); font-weight: 600; }
</style>
