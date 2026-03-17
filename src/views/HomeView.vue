<template>
  <div class="home">
    <!-- Hero -->
    <div class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="hero-icon">🌍</span>
          ¿Cómo está el clima hoy?
        </h1>
        <p class="hero-sub">
          {{ isAuthenticated ? `Bienvenido, ${firstName} 👋` : 'Busca cualquier ciudad del mundo' }}
        </p>

        <!-- Search bar -->
        <form class="search-form" @submit.prevent="handleSearch">
          <input
            v-model="query"
            class="search-input"
            type="text"
            placeholder="Buscar ciudad... (ej: Santiago, Madrid, Tokyo)"
            :disabled="loading"
          />
          <button class="search-btn" type="submit" :disabled="loading || !query.trim()">
            <span v-if="loading" class="spinner"></span>
            <span v-else>🔍</span>
          </button>
        </form>

        <!-- Quick cities -->
        <div class="quick-cities">
          <span class="quick-label">Ciudades:</span>
          <button
            v-for="city in quickCities"
            :key="city"
            class="quick-btn"
            @click="searchCity(city)"
          >{{ city }}</button>
        </div>
      </div>
    </div>

    <!-- Results -->
    <div class="page">
      <!-- Error -->
      <div v-if="error" class="alert-error">
        ⚠️ {{ error }}
      </div>

      <!-- Weather card -->
      <div v-if="current && !loading" class="weather-card">
        <div class="wc-top">
          <div class="wc-city">
            <h2>{{ current.city }}</h2>
            <span class="wc-country">{{ current.country }}</span>
            <!-- Favorite toggle (solo si está logueado) -->
            <button
              v-if="isAuthenticated"
              class="fav-btn"
              :class="{ active: isFavorite(current.city) }"
              @click="toggleFav(current.city)"
              :title="isFavorite(current.city) ? 'Quitar de favoritos' : 'Agregar a favoritos'"
            >
              {{ isFavorite(current.city) ? '⭐' : '☆' }}
            </button>
          </div>
          <div class="wc-temp">
            <span class="temp-main">{{ displayTemp(current) }}°</span>
            <span class="temp-unit">{{ unit }}</span>
          </div>
        </div>

        <div class="wc-mid">
          <span class="wc-icon">{{ current.icon }}</span>
          <span class="wc-condition">{{ current.condition }}</span>
        </div>

        <div class="wc-stats">
          <div class="stat">
            <span class="stat-icon">💧</span>
            <span class="stat-val">{{ current.humidity }}%</span>
            <span class="stat-lbl">Humedad</span>
          </div>
          <div class="stat">
            <span class="stat-icon">💨</span>
            <span class="stat-val">{{ current.wind }} km/h</span>
            <span class="stat-lbl">Viento</span>
          </div>
          <div class="stat">
            <span class="stat-icon">🌡️</span>
            <span class="stat-val">{{ displayFeels(current) }}°</span>
            <span class="stat-lbl">Sensación</span>
          </div>
          <div class="stat">
            <span class="stat-icon">☀️</span>
            <span class="stat-val">UV {{ current.uv }}</span>
            <span class="stat-lbl">Índice UV</span>
          </div>
        </div>

        <!-- Forecast -->
        <div class="forecast">
          <div v-for="day in current.forecast" :key="day.day" class="forecast-day">
            <span class="f-day">{{ day.day }}</span>
            <span class="f-icon">{{ day.icon }}</span>
            <span class="f-max">{{ displayForecastTemp(day.max_c, day.max_f || (day.max_c * 9/5 + 32)) }}°</span>
            <span class="f-min">{{ displayForecastTemp(day.min_c, day.min_f || (day.min_c * 9/5 + 32)) }}°</span>
          </div>
        </div>

        <p v-if="!isAuthenticated" class="login-hint">
          <router-link to="/login">Inicia sesión</router-link> para guardar esta ciudad en tus favoritos
        </p>
      </div>

      <!-- Loading skeleton -->
      <div v-if="loading" class="skeleton-card">
        <div class="sk sk-title"></div>
        <div class="sk sk-temp"></div>
        <div class="sk sk-row"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapState } from 'vuex'

export default {
  name: 'HomeView',
  data() {
    return {
      query: '',
      quickCities: ['Santiago', 'Buenos Aires', 'Madrid', 'Lima', 'Tokyo'],
    }
  },
  computed: {
    ...mapGetters('auth', ['isAuthenticated', 'currentUser', 'unit', 'favorites']),
    ...mapState('weather', ['current', 'loading', 'error']),
    firstName() { return this.currentUser?.name?.split(' ')[0] || '' },
  },
  methods: {
    handleSearch() {
      if (!this.query.trim()) return
      this.$store.dispatch('weather/search', this.query.trim())
    },
    searchCity(city) {
      this.query = city
      this.$store.dispatch('weather/search', city)
    },
    displayTemp(w) { return this.unit === 'F' ? Math.round(w.temp_f) : w.temp_c },
    displayFeels(w) { return this.unit === 'F' ? Math.round(w.feels_like_f) : w.feels_like_c },
    displayForecastTemp(c, f) { return this.unit === 'F' ? Math.round(f) : c },
    isFavorite(city) { return this.favorites.includes(city) },
    toggleFav(city) { this.$store.commit('auth/toggleFavorite', city) },
  },
}
</script>

<style scoped>
/* ── Hero ─────────────────────────────────────── */
.hero {
  background: linear-gradient(160deg, #0a1628 0%, #0c2a4a 50%, #0a1628 100%);
  border-bottom: 1px solid var(--border);
  padding: 4rem 1.5rem 3rem;
}
.hero-content {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
}
.hero-icon { font-size: 2.5rem; display: block; margin-bottom: 0.5rem; }
.hero-title {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  font-weight: 800;
  color: #fff;
  margin-bottom: 0.5rem;
  line-height: 1.2;
}
.hero-sub { color: var(--text2); margin-bottom: 2rem; font-size: 1.05rem; }

.search-form {
  display: flex;
  gap: 0.75rem;
  max-width: 560px;
  margin: 0 auto 1.2rem;
}
.search-input {
  flex: 1;
  padding: 0.85rem 1.2rem;
  background: rgba(255,255,255,0.07);
  border: 1.5px solid rgba(255,255,255,0.15);
  border-radius: 12px;
  color: #fff;
  font-family: var(--font-main);
  font-size: 1rem;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.search-input:focus {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(56,189,248,0.15);
}
.search-input::placeholder { color: rgba(255,255,255,0.35); }
.search-input:disabled { opacity: 0.6; }

.search-btn {
  padding: 0 1.4rem;
  background: var(--accent);
  color: #000;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 700;
  transition: opacity 0.2s, transform 0.15s;
  display: flex;
  align-items: center;
  justify-content: center;
  min-width: 54px;
}
.search-btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
.search-btn:disabled { opacity: 0.5; cursor: not-allowed; }

.quick-cities {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}
.quick-label { font-size: 0.8rem; color: var(--text3); }
.quick-btn {
  padding: 0.3rem 0.8rem;
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.12);
  border-radius: 20px;
  color: var(--text2);
  font-size: 0.82rem;
  font-family: var(--font-main);
  cursor: pointer;
  transition: all 0.2s;
}
.quick-btn:hover { background: rgba(56,189,248,0.15); border-color: var(--accent); color: var(--accent); }

/* ── Weather Card ─────────────────────────────── */
.weather-card {
  background: var(--surface2);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 2rem;
  box-shadow: var(--shadow);
  animation: slideUp 0.3s ease;
}
@keyframes slideUp { from { opacity:0; transform: translateY(16px); } }

.wc-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}
.wc-city h2 { font-size: 1.8rem; font-weight: 700; }
.wc-country {
  display: inline-block;
  margin-left: 0.5rem;
  padding: 0.15rem 0.5rem;
  background: var(--surface);
  border-radius: 6px;
  font-size: 0.8rem;
  color: var(--text2);
  font-family: var(--font-mono);
  vertical-align: middle;
}
.fav-btn {
  background: none;
  border: none;
  font-size: 1.3rem;
  cursor: pointer;
  margin-left: 0.5rem;
  vertical-align: middle;
  opacity: 0.5;
  transition: opacity 0.2s, transform 0.2s;
}
.fav-btn:hover, .fav-btn.active { opacity: 1; transform: scale(1.2); }

.wc-temp { text-align: right; }
.temp-main { font-size: 3.5rem; font-weight: 800; font-family: var(--font-mono); line-height: 1; }
.temp-unit { font-size: 1.2rem; color: var(--text2); margin-left: 2px; }

.wc-mid {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}
.wc-icon { font-size: 2rem; }
.wc-condition { font-size: 1.1rem; color: var(--text2); }

.wc-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
}
@media (max-width: 500px) { .wc-stats { grid-template-columns: repeat(2, 1fr); } }

.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.2rem;
  padding: 0.8rem;
  background: var(--surface);
  border-radius: 12px;
  text-align: center;
}
.stat-icon { font-size: 1.2rem; }
.stat-val { font-weight: 700; font-size: 0.95rem; font-family: var(--font-mono); }
.stat-lbl { font-size: 0.72rem; color: var(--text3); text-transform: uppercase; letter-spacing: 0.05em; }

.forecast {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.75rem;
  margin-bottom: 1rem;
}
.forecast-day {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.3rem;
  padding: 0.8rem;
  background: var(--surface);
  border-radius: 12px;
}
.f-day { font-size: 0.78rem; color: var(--text3); text-transform: uppercase; letter-spacing: 0.05em; }
.f-icon { font-size: 1.4rem; }
.f-max { font-weight: 700; font-family: var(--font-mono); font-size: 0.9rem; }
.f-min { color: var(--text3); font-size: 0.82rem; font-family: var(--font-mono); }

.login-hint {
  text-align: center;
  font-size: 0.85rem;
  color: var(--text3);
  margin-top: 0.5rem;
}
.login-hint a { color: var(--accent); }

/* ── Skeleton ─────────────────────────────────── */
.skeleton-card {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 20px;
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.sk {
  background: var(--surface2);
  border-radius: 8px;
  animation: pulse 1.5s ease-in-out infinite;
}
@keyframes pulse { 0%,100%{opacity:0.5} 50%{opacity:1} }
.sk-title { height: 32px; width: 60%; }
.sk-temp  { height: 80px; width: 40%; }
.sk-row   { height: 60px; }
</style>
