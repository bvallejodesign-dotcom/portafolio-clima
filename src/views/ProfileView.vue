<template>
  <div class="page">
    <div class="profile-layout">
      <!-- Left: user info -->
      <div class="profile-sidebar card-elevated">
        <div class="avatar-circle">{{ currentUser.avatar }}</div>
        <h2>{{ currentUser.name }}</h2>
        <p class="profile-email">{{ currentUser.email }}</p>
        <div class="profile-stats">
          <div class="p-stat">
            <span class="p-stat-val">{{ favorites.length }}</span>
            <span class="p-stat-lbl">Favoritos</span>
          </div>
          <div class="p-stat">
            <span class="p-stat-val">{{ unit }}</span>
            <span class="p-stat-lbl">Unidad</span>
          </div>
        </div>
        <button class="btn-ghost logout-btn" @click="handleLogout">🚪 Cerrar sesión</button>
      </div>

      <!-- Right: preferences -->
      <div class="profile-main">
        <section class="pref-section card">
          <h3 class="section-title">🌡️ Unidad de temperatura</h3>
          <p class="section-desc">Elige cómo se muestran las temperaturas en toda la app.</p>
          <div class="unit-toggle">
            <button
              :class="['unit-btn', unit === 'C' && 'active']"
              @click="setUnit('C')"
            >
              <span class="unit-symbol">°C</span>
              <span class="unit-name">Celsius</span>
              <span class="unit-example">Ej: 22°C</span>
            </button>
            <button
              :class="['unit-btn', unit === 'F' && 'active']"
              @click="setUnit('F')"
            >
              <span class="unit-symbol">°F</span>
              <span class="unit-name">Fahrenheit</span>
              <span class="unit-example">Ej: 71°F</span>
            </button>
          </div>
        </section>

        <section class="pref-section card">
          <h3 class="section-title">🎨 Tema de la interfaz</h3>
          <p class="section-desc">Personaliza el aspecto visual de la aplicación.</p>
          <div class="theme-toggle">
            <button
              :class="['theme-btn', theme === 'dark' && 'active']"
              @click="setTheme('dark')"
            >
              <span>🌙</span>
              <span>Oscuro</span>
            </button>
            <button
              :class="['theme-btn', theme === 'light' && 'active']"
              @click="setTheme('light')"
            >
              <span>☀️</span>
              <span>Claro</span>
            </button>
          </div>
        </section>

        <section class="pref-section card">
          <h3 class="section-title">⭐ Mis ciudades favoritas</h3>
          <p class="section-desc">Ciudades que tienes guardadas.</p>
          <div v-if="favorites.length === 0" class="no-favs">
            Aún no tienes favoritos. Busca una ciudad y presiona ☆.
          </div>
          <div v-else class="favs-chips">
            <span
              v-for="city in favorites"
              :key="city"
              class="fav-chip"
            >
              {{ city }}
              <button class="chip-remove" @click="removeFav(city)">✕</button>
            </span>
          </div>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'ProfileView',
  computed: {
    ...mapGetters('auth', ['currentUser', 'favorites', 'unit', 'theme']),
  },
  methods: {
    setUnit(u) { this.$store.commit('auth/updatePreferences', { unit: u }) },
    setTheme(t) { this.$store.commit('auth/updatePreferences', { theme: t }) },
    removeFav(city) { this.$store.commit('auth/toggleFavorite', city) },
    handleLogout() {
      this.$store.dispatch('auth/logout')
      this.$router.push({ name: 'Login' })
    },
  },
}
</script>

<style scoped>
.profile-layout { display: grid; grid-template-columns: 260px 1fr; gap: 1.5rem; align-items: start; }
@media (max-width: 700px) { .profile-layout { grid-template-columns: 1fr; } }

.profile-sidebar {
  display: flex; flex-direction: column; align-items: center;
  gap: 0.75rem; text-align: center;
}
.avatar-circle { font-size: 3.5rem; }
.profile-sidebar h2 { font-size: 1.2rem; font-weight: 700; }
.profile-email { color: var(--text2); font-size: 0.85rem; }

.profile-stats { display: flex; gap: 1.5rem; margin: 0.5rem 0; }
.p-stat { display: flex; flex-direction: column; align-items: center; }
.p-stat-val { font-weight: 700; font-size: 1.4rem; font-family: var(--font-mono); color: var(--accent); }
.p-stat-lbl { font-size: 0.72rem; color: var(--text3); text-transform: uppercase; }

.logout-btn { width: 100%; margin-top: 0.5rem; }

.profile-main { display: flex; flex-direction: column; gap: 1rem; }
.pref-section { display: flex; flex-direction: column; gap: 0.75rem; }
.section-title { font-size: 1rem; font-weight: 700; }
.section-desc  { font-size: 0.85rem; color: var(--text2); }

.unit-toggle { display: flex; gap: 1rem; }
.unit-btn {
  flex: 1; display: flex; flex-direction: column; align-items: center; gap: 0.2rem;
  padding: 1rem; background: var(--bg3); border: 2px solid var(--border);
  border-radius: 12px; cursor: pointer; transition: all 0.2s; font-family: var(--font-main);
}
.unit-btn.active { border-color: var(--accent); background: rgba(56,189,248,0.1); }
.unit-symbol { font-size: 1.5rem; font-weight: 800; font-family: var(--font-mono); color: var(--accent); }
.unit-name   { font-size: 0.85rem; font-weight: 600; color: var(--text); }
.unit-example{ font-size: 0.75rem; color: var(--text3); }

.theme-toggle { display: flex; gap: 1rem; }
.theme-btn {
  flex: 1; display: flex; align-items: center; justify-content: center; gap: 0.5rem;
  padding: 0.8rem; background: var(--bg3); border: 2px solid var(--border);
  border-radius: 12px; cursor: pointer; font-size: 0.9rem; font-weight: 600;
  font-family: var(--font-main); color: var(--text2); transition: all 0.2s;
}
.theme-btn.active { border-color: var(--accent); background: rgba(56,189,248,0.1); color: var(--text); }

.no-favs { font-size: 0.85rem; color: var(--text3); font-style: italic; }
.favs-chips { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.fav-chip {
  display: inline-flex; align-items: center; gap: 0.4rem;
  padding: 0.3rem 0.75rem; background: rgba(56,189,248,0.1);
  border: 1px solid rgba(56,189,248,0.25); border-radius: 20px;
  font-size: 0.85rem; color: var(--accent);
}
.chip-remove {
  background: none; border: none; cursor: pointer; color: var(--text3);
  font-size: 0.75rem; padding: 0; transition: color 0.2s;
}
.chip-remove:hover { color: var(--red); }
</style>
