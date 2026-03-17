<template>
  <div class="app" :class="themeClass">
    <!-- ── Navbar ────────────────────────────────────── -->
    <nav class="navbar">
      <router-link to="/" class="brand">
        <span class="brand-icon">🌤</span>
        <span class="brand-name">ClimaApp</span>
      </router-link>

      <div class="nav-links">
        <router-link to="/" class="nav-link">Inicio</router-link>

        <template v-if="isAuthenticated">
          <router-link to="/favoritos" class="nav-link">
            ⭐ Favoritos
            <span v-if="favorites.length" class="badge">{{ favorites.length }}</span>
          </router-link>
          <router-link to="/perfil" class="nav-link">Perfil</router-link>

          <div class="nav-user">
            <span class="user-avatar">{{ currentUser.avatar }}</span>
            <span class="user-name">{{ firstName }}</span>
          </div>

          <button class="btn-logout" @click="handleLogout">Salir</button>
        </template>

        <template v-else>
          <router-link to="/login"    class="nav-link">Ingresar</router-link>
          <router-link to="/registro" class="btn-register">Registrarse</router-link>
        </template>
      </div>
    </nav>

    <!-- ── Content ───────────────────────────────────── -->
    <main class="main">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'App',
  computed: {
    ...mapGetters('auth', ['isAuthenticated', 'currentUser', 'favorites', 'theme']),
    firstName() {
      return this.currentUser?.name?.split(' ')[0] || ''
    },
    themeClass() {
      return this.theme === 'light' ? 'theme-light' : 'theme-dark'
    },
  },
  methods: {
    handleLogout() {
      this.$store.dispatch('auth/logout')
      this.$router.push({ name: 'Login' })
    },
  },
}
</script>

<style>
/* ── Google Fonts ─────────────────────────────── */
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Space+Mono:wght@400;700&display=swap');

/* ── Reset ───────────────────────────────────── */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

/* ── Tokens ──────────────────────────────────── */
:root {
  --font-main: 'Outfit', sans-serif;
  --font-mono: 'Space Mono', monospace;

  /* Dark theme (default) */
  --bg:         #0a0f1e;
  --bg2:        #0f1729;
  --bg3:        #141e35;
  --surface:    rgba(255,255,255,0.05);
  --surface2:   rgba(255,255,255,0.08);
  --border:     rgba(255,255,255,0.1);
  --text:       #e2e8f0;
  --text2:      #94a3b8;
  --text3:      #64748b;
  --accent:     #38bdf8;
  --accent2:    #0ea5e9;
  --gold:       #f59e0b;
  --green:      #10b981;
  --red:        #ef4444;
  --radius:     14px;
  --shadow:     0 8px 32px rgba(0,0,0,0.4);
}

.theme-light {
  --bg:       #f0f4ff;
  --bg2:      #e8eeff;
  --bg3:      #dde5ff;
  --surface:  rgba(255,255,255,0.7);
  --surface2: rgba(255,255,255,0.9);
  --border:   rgba(0,0,50,0.12);
  --text:     #1e293b;
  --text2:    #475569;
  --text3:    #94a3b8;
  --shadow:   0 8px 32px rgba(0,0,80,0.12);
}

/* ── Base ─────────────────────────────────────── */
body {
  font-family: var(--font-main);
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  transition: background 0.3s, color 0.3s;
}

a { text-decoration: none; color: inherit; }
button { font-family: var(--font-main); cursor: pointer; border: none; }

/* ── App shell ────────────────────────────────── */
.app { min-height: 100vh; display: flex; flex-direction: column; }
.main { flex: 1; }

/* ── Navbar ───────────────────────────────────── */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
  height: 64px;
  background: var(--bg2);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(12px);
  position: sticky;
  top: 0;
  z-index: 100;
}

.brand {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 700;
  font-size: 1.2rem;
}
.brand-icon { font-size: 1.5rem; }
.brand-name { color: var(--accent); }

.nav-links {
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.nav-link {
  padding: 0.4rem 0.8rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--text2);
  transition: color 0.2s, background 0.2s;
  position: relative;
}
.nav-link:hover,
.nav-link.router-link-active { color: var(--text); background: var(--surface); }

.badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--gold);
  color: #000;
  font-size: 0.65rem;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  margin-left: 4px;
}

.nav-user {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.3rem 0.7rem;
  background: var(--surface);
  border-radius: 8px;
  margin-left: 0.5rem;
}
.user-avatar { font-size: 1.1rem; }
.user-name { font-size: 0.85rem; font-weight: 600; color: var(--accent); }

.btn-logout {
  padding: 0.4rem 1rem;
  background: transparent;
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text2);
  font-size: 0.85rem;
  transition: all 0.2s;
  margin-left: 0.5rem;
}
.btn-logout:hover { border-color: var(--red); color: var(--red); }

.btn-register {
  padding: 0.4rem 1rem;
  background: var(--accent);
  border-radius: 8px;
  color: #000;
  font-size: 0.85rem;
  font-weight: 600;
  transition: opacity 0.2s;
  margin-left: 0.25rem;
}
.btn-register:hover { opacity: 0.85; }

/* ── Page transition ──────────────────────────── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s, transform 0.2s; }
.fade-enter-from { opacity: 0; transform: translateY(8px); }
.fade-leave-to   { opacity: 0; transform: translateY(-8px); }

/* ── Shared utilities ─────────────────────────── */
.page {
  max-width: 900px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem;
}
.page-wide {
  max-width: 1100px;
  margin: 0 auto;
  padding: 2.5rem 1.5rem;
}
.card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  backdrop-filter: blur(8px);
}
.card-elevated {
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 1.5rem;
  box-shadow: var(--shadow);
}

/* Form base */
.form-group { display: flex; flex-direction: column; gap: 0.4rem; }
.form-label { font-size: 0.8rem; font-weight: 600; color: var(--text2); text-transform: uppercase; letter-spacing: 0.05em; }
.form-input {
  padding: 0.75rem 1rem;
  background: var(--bg3);
  border: 1.5px solid var(--border);
  border-radius: 10px;
  color: var(--text);
  font-family: var(--font-main);
  font-size: 0.95rem;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.form-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(56,189,248,0.15);
}
.form-input::placeholder { color: var(--text3); }

.btn-primary {
  padding: 0.8rem 1.5rem;
  background: var(--accent);
  color: #000;
  border-radius: 10px;
  font-weight: 700;
  font-size: 0.95rem;
  transition: opacity 0.2s, transform 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
.btn-primary:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

.btn-ghost {
  padding: 0.7rem 1.2rem;
  background: transparent;
  border: 1.5px solid var(--border);
  color: var(--text2);
  border-radius: 10px;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.2s;
}
.btn-ghost:hover { border-color: var(--accent); color: var(--accent); }

.alert-error {
  padding: 0.75rem 1rem;
  background: rgba(239,68,68,0.1);
  border: 1px solid rgba(239,68,68,0.3);
  border-radius: 8px;
  color: #fca5a5;
  font-size: 0.88rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.spinner {
  width: 16px; height: 16px;
  border: 2.5px solid rgba(0,0,0,0.2);
  border-top-color: #000;
  border-radius: 50%;
  animation: spin 0.65s linear infinite;
  display: inline-block;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
