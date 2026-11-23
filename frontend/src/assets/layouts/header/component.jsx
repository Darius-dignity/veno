import { useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { IconSun, IconMoon, IconEye } from "@tabler/icons-react"
import useThemeStore from "../../stores/theme.js"
import useSWR from "swr"

const HeaderComponent = () => {

    const { data } = useSWR("/api/categories")

    const { theme, toggleTheme } = useThemeStore()
    const { pathname } = useLocation()
    const [isDark, setIsDark] = useState(theme == "dark" ? true : false)
    const [admin, setAdmin] = useState(pathname != "/menu" ? true : false)

    document.documentElement.setAttribute("data-theme", theme)

    function handleToggleTheme() {
        setIsDark(prev => !prev)
        toggleTheme()
        document.documentElement.setAttribute("data-theme", theme)
    }

    return (
        <header className="w-full h-14 flex fixed top-0 flex-row bg-bgc shadow-bar">
            <div className="w-5/12 h-full flex flex-row items-center justify-center">
                <div className="h-full w-3/12 p-2">
                    {
                        admin ? <button className="bg-pr h-full w-full rounded-full flex items-center justify-center">
                                    <p className="text-white text-lg">A</p>
                                </button>
                            : <></>
                    }
                </div>
                <div className="h-full w-3/12 p-2">
                    <button type="button" onClick={handleToggleTheme} className="w-full h-full bg-bgc shadow-sc rounded-xl flex items-center justify-center shadow-raised transition duration-300 hover:opacity-80">
                        {isDark ? <IconMoon className="text-th" size={20} /> : <IconSun className="text-th" size={20} />}
                    </button>
                </div>
                <div className="h-full w-6/12 p-2">
                    {
                        admin ? <Link to="/menu" type="button" className="w-full h-full rounded-xl shadow-raised flex flex-row items-center justify-center gap-2 transition duration-300 hover:opacity-80">
                                    <IconEye className="text-th" size={20} />
                                    <p className="text-xs text-th">مشاهده</p>
                                </Link>
                            : <></>
                    }
                </div>
            </div>
            <div className="w-4/12 h-full flex items-center justify-center p-2">
                
            </div>
            <div className="w-3/12 h-full flex flex-row-reverse items-center justify-center gap-1">
                <img src="/public/images/statics/logo.webp" alt="logo" className="h-full" />
                <h1 className="text-2xl text-pr cursor-default">ونو</h1>
            </div>
        </header>
    )
}

export default HeaderComponent