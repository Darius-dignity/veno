import { useState } from "react"
import useSWR from "swr"
import useSWRMutation from "swr/mutation"
import axios from "axios"
import { toast } from "sonner"
import { IconClockEdit, IconTagDollar, IconTag } from "@tabler/icons-react"
import formatDate from "../../utils/date"

const MenuPage = () => {

    const [active, setActive] = useState("")
    const [items, setItems] = useState([])
    const [currentCategory, setCurrentCategory] = useState("")
    const { data: categories, mutate: refreshCategories } = useSWR("/api/categories/menu")
    const { data: fetchedItems, trigger: triggerItems } = useSWRMutation("/api/items/menu", async (url, { arg: catId }) => {
        const response = await axios.get(`${url}/${catId}`)
        return response.data
    })
    
    async function handleClickSeeItems(cat) {
        try {
            const result = await triggerItems(cat.id)
            setActive(cat.id)
            setCurrentCategory(cat.name)
            setItems(result)
        } catch (error) {
            console.error(error.message)
            toast.error(error.message)
        }
    }

    return (
        <>
            <section className="w-full h-full flex flex-row items-center justify-center gap-y-3">
                
                <div className="w-full h-28 flex flex-row justify-center items-start py-1 px-2 gap-x-4 overflow-y-hidden overflow-x-auto scrollbar-thin scrollbar-thumb-bgc">
                    {
                        categories.map(category => (
                            <button key={category.id} type="button" onClick={() => handleClickSeeItems(category)} className={`h-full w-18 shrink-0 shadow-raised rounded-3xl transition duration-300 flex flex-col justify-center items-center p-2 gap-y-1 hover:opacity-80 ${active === category.id ? "bg-sec" : "bg-bgc"}`}>
                                <div className="w-full h-1/2 flex items-center justify-center p-2">
                                    <img src={category.icon || "/public/images/category/category.svg"} alt="category icon" className="object-contain" />
                                </div>
                                <div className="w-full h-1/2 justify-center items-center p-2">
                                    <h4 className={`text-xs font-semibold ${active === category.id ? "text-thmg" : "text-t"}`}>
                                        {category.name}
                                    </h4>
                                </div>
                            </button>
                        ))
                    }
                </div>

            </section>
            <section className="w-full h-full flex flex-col items-center justify-center p-1 gap-y-1">
                <div className="w-full h-8 flex flex-row items-center justify-start px-2 py-1">
                    <div className="w-1/2 h-full px-1">
                        <h3 className="text-th font-semibold">{currentCategory || "انتخاب نشده"}</h3>
                    </div>
                    <div className="w-1/2 h-full flex flex-row items-center justify-end px-2 gap-x-2">
                        <IconTag size={16} className="text-t" />
                        <p className="text-t text-xs font-semibold">{items.length + " آیتم"}</p>
                    </div>
                </div>

                <div className="w-full h-fit flex flex-col items-center justify-center p-1 gap-2">
                    {
                        items.map(item => (
                            <div key={item.id} className="w-full h-78 px-6 flex flex-col items-center justify-start py-2 rounded-xl shadow-raised-sm bg-bgc">
                                <div className="w-full h-3/5 flex items-center justify-center rounded-lg">
                                    <img src={item.image || "/public/images/category/category.svg"} alt="item's image" className=" w-full h-full object-contain" />
                                </div>
                                <div className="w-full h-1/5 flex flex-col items-start justify-start">
                                    <h4 className="text-th font-semibold text-xl">{item.name}</h4>
                                    <p className="text-td text-sm">{item.description}</p>
                                </div>
                                <div className="w-full h-1/5 flex flex-row items-center justify-start">
                                    <div className="shadow-inset w-3/12 h-4/5 bg-frc rounded-2xl flex flex-row items-center justify-center gap-x-1">
                                        <IconTagDollar size={20} className="text-pr" stroke={2} />
                                        <p className="text-pr text-lg font-bold">{item.price}</p>
                                    </div>
                                    <div className="h-full w-9/12 flex flex-row items-center justify-end px-3 gap-x-1">
                                        <IconClockEdit size={16} className="text-th" />
                                        <p className="text-xs text-td">{formatDate(item.updatedAt)[0]}</p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </section>
        </>
    )
}

export default MenuPage