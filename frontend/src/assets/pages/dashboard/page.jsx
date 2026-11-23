import { IconCategory } from "@tabler/icons-react"
import { Link } from "react-router-dom"

const DashboardPage = () => {

    return (
        <div className="w-full h-[88vh] flex flex-col items-center">
            <Link to="/dashboard/categories" className="w-full flex items-center justify-center">
                <button type="button" className="w-10/12 h-10 bg-pr text-white rounded-md shadow-sm transition duration-300 flex flex-row gap-x-2 justify-center items-center hover:opacity-80">
                    دسته بندی ها
                    <IconCategory />
                </button>
            </Link>
        </div>
    )
}

export default DashboardPage