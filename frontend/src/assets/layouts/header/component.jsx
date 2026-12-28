import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { IconSun, IconMoon, IconEye } from "@tabler/icons-react"
import useThemeStore from "../../stores/theme.js"
import useSWR from "swr"
import axios from "axios"
import authFetcher from "../../utils/auth.js"

const HeaderComponent = () => {

    const { theme, toggleTheme } = useThemeStore()
    const { pathname } = useLocation()
    const navigate = useNavigate()
    const { data: auth, mutate: refreshAuth } = useSWR("/api/auth/me", authFetcher)
    const [isDark, setIsDark] = useState(theme == "dark" ? true : false)
    const admin = pathname != "/"

    document.documentElement.setAttribute("data-theme", theme)

    function handleToggleTheme() {
        setIsDark(prev => !prev)
        toggleTheme()
        document.documentElement.setAttribute("data-theme", theme)
    }

    async function handleLogout() {
        try {
            await axios.post("/api/auth/logout")
        } catch (error) {
            if (error.response?.status !== 404) throw error
        }
        await refreshAuth()
        navigate("/login", { replace: true })
    }

    return (
        <header className="w-full h-14 flex fixed top-0 flex-row bg-bgc shadow-bar">

            <div className="w-3/12 h-full flex flex-row-reverse items-center justify-center gap-1">
                <h1 className="text-2xl text-pr cursor-default">ونو</h1>
                <img src="/images/statics/logo.webp" alt="logo" className="h-full" />
            </div>

            <div className="w-4/12 h-full flex items-center justify-center p-2" />

            <div className="w-5/12 h-full flex flex-row items-center justify-center">

                <div className="h-full w-3/12 p-2">
                    {
                        admin && 
                            <button type="button" onClick={handleLogout} className="bg-pr h-full aspect-square rounded-full flex items-center justify-center">
                                <p className="text-white text-lg">A</p>
                            </button>
                    }
                </div>
                
                <div className="h-full w-6/12 p-2">
                    {
                        admin &&
                            <Link to="/" className="h-full w-full rounded-xl shadow-raised flex flex-row items-center justify-center gap-2 transition duration-300 hover:opacity-80">
                                <IconEye className="text-th" size={20} />
                                <p className="text-xs text-th">مشاهده</p>
                            </Link>
                    }
                </div>

                <div className="h-full aspect-square p-2">
                    <button type="button" onClick={handleToggleTheme} className="w-full h-full bg-bgc shadow-sc rounded-xl flex items-center justify-center shadow-raised transition duration-300 hover:opacity-80">
                        {isDark ? <IconMoon className="text-th" size={20} /> : <IconSun className="text-th" size={20} />}
                    </button>
                </div>

            </div>

        </header>
    )
}

export default HeaderComponent
