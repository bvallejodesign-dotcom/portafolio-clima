import { fetchWeather } from '@/api/weatherApi.js'

export default {
  namespaced: true,
  state: () => ({
    current: null,
    loading: false,
    error: null,
    lastCity: '',
  }),
  mutations: {
    setWeather(state, data) { state.current = data },
    setLoading(state, v) { state.loading = v },
    setError(state, msg) { state.error = msg },
    setLastCity(state, city) { state.lastCity = city },
  },
  actions: {
    async search({ commit }, city) {
      commit('setLoading', true)
      commit('setError', null)
      commit('setLastCity', city)
      try {
        const data = await fetchWeather(city)
        commit('setWeather', data)
      } catch (e) {
        commit('setError', e.message)
        commit('setWeather', null)
      } finally {
        commit('setLoading', false)
      }
    },
  },
}
