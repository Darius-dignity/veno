import useSWR from "swr"
import { IconCirclePlus } from "@tabler/icons-react"
import { Link } from "react-router-dom"

const CategoriesPage = () => {

    const { data } = useSWR("/api/categories")

    return (
        <div className="w-full h-[88vh] flex flex-col">
            <div className="h-12 flex flex-row gap-1 px-2 items-center">
                <button type="button" className="flex flex-row justify-center items-center bg-green-200 h-8 text-green-600 w-22 rounded-sm gap-x-2 shadow-sm hover:opacity-65 hover:shadow-md transition duration-300">اضافه <IconCirclePlus className="text-green-600" size={21} /></button>
            </div>
            <div className="flex flex-row h-full overflow-y-scroll p-1 gap-3 flex-wrap">
                {
                    data.map(category => (
                        <Link key={category.id} to={`/dashboard/categories/${category.id}`} className="h-38 aspect-square bg-frc shadow-md rounded-md flex flex-col">
                            <div className="w-full rounded-sm h-9/12">
                                <img src={category.icon || "/public/images/category/category.svg"} alt="category" className="w-full h-full rounded-tr-md rounded-tl-md" />
                            </div>
                            <div className="w-full flex flex-row p-2 justify-center items-center mt-auto h-3/12">
                                <p className="text-th text-sm font-semibold">{category.name}</p>
                            </div>
                        </Link>
                    ))
                }
            </div>
        </div>
    )
}

export default CategoriesPage