import axios from "axios"

// Every axios request of the app carries this header.
// In production the server only answers /api requests that have it,
// so an API URL typed into the address bar is refused (403).
axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest"
axios.defaults.withCredentials = true

export default axios
