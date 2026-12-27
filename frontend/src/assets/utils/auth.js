import axios from "axios"

// During a rolling cPanel deployment the old backend may serve the new static
// frontend for a short time. Treat a missing auth route as legacy mode so the
// existing admin panel remains usable until both sides are updated together.
const authFetcher = async (url) => {
  try {
    const response = await axios.get(url)
    return response.data
  } catch (error) {
    if (error.response?.status === 404) return { authenticated: true, legacy: true }
    throw error
  }
}

export default authFetcher
