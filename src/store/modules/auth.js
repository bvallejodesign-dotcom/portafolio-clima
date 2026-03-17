import { loginUser, registerUser } from '@/api/authApi.js'

export default {
  namespaced: true,
  state: () => ({
    user: JSON.parse(localStorage.getItem('clima_user') || 'null'),
    loading: false,
    error: null,
  }),
  getters: {
    isAuthenticated: s => !!s.user,
    currentUser: s => s.user,
    unit: s => s.user?.preferences?.unit || 'C',
    theme: s => s.user?.preferences?.theme || 'dark',
    favorites: s => s.user?.favorites || [],
  },
  mutations: {
    setUser(state, user) {
      state.user = user
      if (user) localStorage.setItem('clima_user', JSON.stringify(user))
      else localStorage.removeItem('clima_user')
    },
    setLoading(state, v) { state.loading = v },
    setError(state, msg) { state.error = msg },
    updatePreferences(state, prefs) {
      if (!state.user) return
      state.user = { ...state.user, preferences: { ...state.user.preferences, ...prefs } }
      localStorage.setItem('clima_user', JSON.stringify(state.user))
    },
    toggleFavorite(state, city) {
      if (!state.user) return
      const favs = [...(state.user.favorites || [])]
      const idx = favs.indexOf(city)
      if (idx >= 0) favs.splice(idx, 1)
      else favs.push(city)
      state.user = { ...state.user, favorites: favs }
      localStorage.setItem('clima_user', JSON.stringify(state.user))
    },
  },
  actions: {
    async login({ commit }, credentials) {
      commit('setLoading', true)
      commit('setError', null)
      try {
        const user = await loginUser(credentials)
        commit('setUser', user)
      } catch (e) {
        commit('setError', e.message)
        throw e
      } finally {
        commit('setLoading', false)
      }
    },
    async register({ commit }, data) {
      commit('setLoading', true)
      commit('setError', null)
      try {
        const user = await registerUser(data)
        commit('setUser', user)
      } catch (e) {
        commit('setError', e.message)
        throw e
      } finally {
        commit('setLoading', false)
      }
    },
    logout({ commit }) {
      commit('setUser', null)
    },
  },
}
