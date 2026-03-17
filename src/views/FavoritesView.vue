<template>
  <div class="page">
    <div class="page-header">
      <h1>⭐ Mis favoritos</h1>
      <p>Ciudades guardadas por <strong>{{ currentUser.name }}</strong></p>
    </div>

    <div v-if="favorites.length === 0" class="empty-state">
      <span class="empty-icon">🗺️</span>
      <h3>Aún no tienes favoritos</h3>
      <p>Busca una ciudad en el inicio y presiona ☆ para guardarla aquí.</p>
      <router-link to="/" class="btn-primary" style="display:inline-flex;margin-top:1rem">
        Ir al buscador
      </router-link>
    </div>

    <div v-else class="favs-grid">
      <div
        v-for="city in favorites"
        :key="city"
        class="fav-card card"
        :class="{ loading: loadingCity === city }"
        @click="searchAndGo(city)"
      >
        <div class="fav-card-top">
          <span class="fav-city-name">{{ city }}</span>
          <button class="fav-remove" @click.stop="removeFav(city)" title="Quitar de favoritos">✕</button>
        </div>
        <div class="fav-weather" v-if="weatherCache[city.toLowerCase()]">
          <span class="fav-icon">{{ weatherCache[city.toLowerCase()].icon }}</span>
          <span class="fav-temp">{{ displayTemp(weatherCache[city.toLowerCase()]) }}° {{ unit }}</span>
          <span class="fav-cond">{{ weatherCache[city.toLowerCase()].condition }}</span>
        </div>
        <div v-else class="fav-loading-hint">Clic para ver el clima</div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import { fetchWeather } from '@/api/weatherApi.js'

export default {
  name: 'FavoritesView',
  data() { return { weatherCache: {}, loadingCity: null } },
  computed: {
    ...mapGetters('auth', ['currentUser', 'favorites', 'unit']),
  },
  mounted() { this.loadAllFavorites() },
  methods: {
    async loadAllFavorites() {
      for (const city of this.favorites) {
        const key = city.toLowerCase()
        if (!this.weatherCache[key]) {
          try {
            const data = await fetchWeather(city)
            this.weatherCache = { ...this.weatherCache, [key]: data }
          } catch { /* ciudad no disponible */ }
        }
      }
    },
    displayTemp(w) { return this.unit === 'F' ? Math.round(w.temp_f) : w.temp_c },
    removeFav(city) { this.$store.commit('auth/toggleFavorite', city) },
    async searchAndGo(city) {
      await this.$store.dispatch('weather/search', city)
      this.$router.push({ name: 'Home' })
    },
  },
}
</script>

<style scoped>
.page-header { margin-bottom: 2rem; }
.page-header h1 { font-size: 1.8rem; font-weight: 700; margin-bottom: 0.3rem; }
.page-header p  { color: var(--text2); }

.empty-state {
  text-align: center; padding: 4rem 2rem;
  background: var(--surface); border: 1px solid var(--border); border-radius: 20px;
}
.empty-icon { font-size: 3rem; display: block; margin-bottom: 1rem; }
.empty-state h3 { font-size: 1.2rem; margin-bottom: 0.5rem; }
.empty-state p  { color: var(--text2); }

.favs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}
.fav-card {
  cursor: pointer; transition: transform 0.2s, box-shadow 0.2s;
  display: flex; flex-direction: column; gap: 0.75rem;
}
.fav-card:hover { transform: translateY(-3px); box-shadow: 0 12px 32px rgba(0,0,0,0.3); }
.fav-card-top { display: flex; justify-content: space-between; align-items: center; }
.fav-city-name { font-weight: 700; font-size: 1rem; }
.fav-remove {
  background: none; border: none; color: var(--text3); cursor: pointer;
  font-size: 0.85rem; transition: color 0.2s; padding: 2px 5px;
}
.fav-remove:hover { color: var(--red); }
.fav-weather { display: flex; flex-direction: column; gap: 0.2rem; }
.fav-icon { font-size: 1.8rem; }
.fav-temp { font-weight: 700; font-size: 1.3rem; font-family: var(--font-mono); }
.fav-cond { font-size: 0.8rem; color: var(--text2); }
.fav-loading-hint { font-size: 0.8rem; color: var(--text3); font-style: italic; }
</style>
