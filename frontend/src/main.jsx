import { createRoot } from "react-dom/client"
import "./assets/utils/axios.js" // must run before any request
import "./styles/index.css"
import "react-loading-skeleton/dist/skeleton.css"
import App from "./assets/App.jsx"

createRoot(document.body).render(<App />)