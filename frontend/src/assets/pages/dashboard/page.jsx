import { IconCheck, IconChevronLeft, IconEye, IconImageInPicture, IconLayersSubtract, IconPlus, IconRefreshDot, IconToolsKitchen3 } from "@tabler/icons-react"
import { Link } from "react-router-dom"
import useSWR from "swr"
import useSWRMutation from "swr/mutation"
import axios from "axios"
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { useState } from "react"
import { toast } from "sonner"

const DashboardPage = () => {

    const [open, setOpen] = useState(false)
    const [categoryName, setCategoryName] = useState("")
    const [categoryDescription, setCategoryDescription] = useState("")
    const [isChecked, setIsChecked] = useState(false)
    const [icon, setIcon] = useState(null)
    const [image, setImage] = useState(null)

    const { data: categories } = useSWR("/api/categories")
    const { data: items } = useSWR("/api/items")

    const { isMutating, error, data: createdCategory, trigger } = useSWRMutation("/api/categories" , async (url, { arg }) => {
        let response = await axios.post(url, arg)
        return response.data
    })

    const availables = items.filter(item => item.isAvailable)
    const unavailables = items.filter(item => !item.isAvailable)

    function handleClickToggleModal() {
        setOpen(prev => !prev)
    }

    function handleChangeCategoryName(e) {
        setCategoryName(e.target.value)
    }

    function handleChangeCategoryDescription(e) {
        setCategoryDescription(e.target.value)
    }

    function handleChangeToggleCheck(e) {
        setIsChecked(e.target.checked)
    }

    function handleChangeUploadIcon(e) {
        setIcon(e.target.files[0])
        var file = e.target.files[0]
        if(file) {
            setImage(URL.createObjectURL(file))
        }
    }

    function handleClickEmptyIcon() {
        setIcon(null)
        setImage(null)
    }

    async function handleSubmitCreateCategory(e) {
        e.preventDefault()
        const formData = new FormData()
        formData.append("name", categoryName)
        formData.append("isActive", isChecked)
        formData.append("description", categoryDescription ? categoryDescription : "")
        formData.append("icon", icon ? icon : null)
        try {
            let res = await trigger(formData)
            toast.success(`${res.name} با موفقیت ساخته شد`)
            setCategoryName("")
            setCategoryDescription("")
            setIsChecked(false)
            setIcon(null)
            setImage(null)
            setOpen(false)
            e.target.reset()
        } catch (error) {
            toast.error(error.message)
        }
    }

    return (
        <section className="w-full h-full flex flex-col items-center p-2 overflow-y-scroll">

            <div className="w-full h-16 flex flex-row items-center justify-center gap-2 p-1">
                <div className="h-full w-1/2 flex flex-col justify-center items-start">
                    <h2 className="text-xl font-semibold text-th">داشبورد</h2>
                    <p className="text-xs text-td">خوش آمدید, منوی شما اینجاست</p>
                </div>
                <div className="h-full w-1/2 flex flex-col justify-center items-end">
                    <button onClick={handleClickToggleModal} type="button" className="bg-pr flex flex-row p-2 rounded-xl gap-x-1 shadow-raised w-1/2 items-center justify-center h-9 transition duration-300 hover:opacity-80">
                        <IconPlus className="text-white" size={18} stroke={3} />
                        <p className="text-white">جدید</p>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 grid-rows-2 w-full gap-4 p-1">
                <div className="shadow-raised rounded-2xl bg-bgc flex flex-row p-6 gap-2">
                    <div className="flex items-center justify-center w-1/3">
                        <div className="bg-frc w-full aspect-square shadow-inset flex items-center justify-center rounded-2xl">
                            <IconLayersSubtract className="text-pr" size={22} />
                        </div>
                    </div>
                    <div className="flex items-center justify-center flex-col w-3/4">
                        <h3 className="text-bold font-bold text-th text-3xl">{categories.length}</h3>
                        <p className="text-xs text-td">دسته ها</p>
                    </div>
                </div>
                <div className="shadow-raised rounded-2xl bg-bgc flex flex-row p-6 gap-2">
                    <div className="flex items-center justify-center w-1/3">
                        <div className="bg-frc w-full aspect-square shadow-inset flex items-center justify-center rounded-2xl">
                            <IconToolsKitchen3 className="text-amber-400" size={22} />
                        </div>
                    </div>
                    <div className="flex items-center justify-center flex-col w-3/4">
                        <h3 className="text-bold font-bold text-th text-3xl">{items.length}</h3>
                        <p className="text-xs text-td">مورد ها</p>
                    </div>
                </div>
                <div className="shadow-raised rounded-2xl bg-bgc flex flex-row p-6 gap-2">
                    <div className="flex items-center justify-center w-1/3">
                        <div className="bg-frc w-full aspect-square shadow-inset flex items-center justify-center rounded-2xl">
                            <IconCheck className="text-green-500" size={22} />
                        </div>
                    </div>
                    <div className="flex items-center justify-center flex-col w-3/4">
                        <h3 className="text-bold font-bold text-th text-3xl">{availables.length}</h3>
                        <p className="text-xs text-td">در دسترس ها</p>
                    </div>
                </div>
                <div className="shadow-raised rounded-2xl bg-bgc flex flex-row p-6 gap-2">
                    <div className="flex items-center justify-center w-1/3">
                        <div className="bg-frc w-full aspect-square shadow-inset flex items-center justify-center rounded-2xl">
                            <IconEye className="text-red-400" size={22} />
                        </div>
                    </div>
                    <div className="flex items-center justify-center flex-col w-3/4">
                        <h3 className="text-bold font-bold text-th text-3xl">{unavailables.length}</h3>
                        <p className="text-xs text-td">پنهان شده ها</p>
                    </div>
                </div>
            </div>

            <div className="w-full h-52 flex flex-col p-2 shadow-raised mt-3 bg-bgc rounded-2xl">
                <div className="h-12 flex flex-row justify-between items-center px-3">
                    <h4 className="text-th font-semibold text">دسته بندی های اخیر</h4>
                    <Link to={"categories"} className="flex flex-row p-1 text-amber-400 justify-center items-center hover:underline hover:opacity-80">
                        <p className="text-sm">همه</p>
                        <IconChevronLeft size={18} />
                    </Link>
                </div>
                <hr className="text-tm opacity-50" />
                <div className="h-12 w-full flex flex-row justify-center items-center p-2">
                    <div className="h-full w-1/3 flex flex-row gap-x-1">
                        <div className="h-full w-4/12 flex items-center justify-center">
                            <img src={categories[categories.length - 1].icon || "/public/images/category/category.svg"} className="h-full aspect-square rounded-lg" alt="category-image" />
                        </div>
                        <div className="h-full w-8/12 flex items-center justify-start">
                            <h5 className="text-sm font-semibold text-t">{categories[categories.length - 1].name}</h5>
                        </div>
                    </div>
                    <div className="h-full w-1/3 flex items-center justify-center">
                        <p className="text-td text-xs">{categories[categories.length - 1].description}</p>
                    </div>
                    <div className="h-full w-1/3 flex items-center justify-center">
                        {
                            categories[categories.length - 1].isActive
                            ?
                            <button type="button" className="bg-green-200 flex flex-row items-center justify-center h-2/3 w-1/2 rounded-4xl gap-x-1">
                                <IconCheck className="text-green-600" size={16} />
                                <p className="text-xs text-green-600">فعال</p>
                            </button>
                            :
                            <button type="button" className="bg-red-200 flex flex-row items-center justify-center h-2/3 w-1/2 rounded-4xl gap-x-1">
                                <IconCheck className="text-red-600" size={16} />
                                <p className="text-xs text-red-600">غیر فعال</p>
                            </button>
                        }
                    </div>
                </div>
                <hr className="text-tm opacity-20" />
                <div className="h-12 w-full flex flex-row justify-center items-center p-2">
                    <div className="h-full w-1/3 flex flex-row gap-x-1">
                        <div className="h-full w-4/12 flex items-center justify-center">
                            <img src={categories[categories.length - 2].icon || "/public/images/category/category.svg"} className="h-full aspect-square rounded-lg" alt="category-image" />
                        </div>
                        <div className="h-full w-8/12 flex items-center justify-start">
                            <h5 className="text-sm font-semibold text-t">{categories[categories.length - 2].name}</h5>
                        </div>
                    </div>
                    <div className="h-full w-1/3 flex items-center justify-center">
                        <p className="text-td text-xs">{categories[categories.length - 2].description}</p>
                    </div>
                    <div className="h-full w-1/3 flex items-center justify-center">
                        {
                            categories[categories.length - 2].isActive
                            ?
                            <button type="button" className="bg-green-200 flex flex-row items-center justify-center h-2/3 w-1/2 rounded-4xl gap-x-1">
                                <IconCheck className="text-green-600" size={16} />
                                <p className="text-xs text-green-600">فعال</p>
                            </button>
                            :
                            <button type="button" className="bg-red-200 flex flex-row items-center justify-center h-2/3 w-1/2 rounded-4xl gap-x-1">
                                <IconCheck className="text-red-600" size={16} />
                                <p className="text-xs text-red-600">غیر فعال</p>
                            </button>
                        }
                    </div>
                </div>
                <hr className="text-tm opacity-20" />
                <div className="h-12 w-full flex flex-row justify-center items-center p-2">
                    <div className="h-full w-1/3 flex flex-row gap-x-1">
                        <div className="h-full w-4/12 flex items-center justify-center">
                            <img src={categories[categories.length - 3].icon || "/public/images/category/category.svg"} className="h-full aspect-square rounded-lg" alt="category-image" />
                        </div>
                        <div className="h-full w-8/12 flex items-center justify-start">
                            <h5 className="text-sm font-semibold text-t">{categories[categories.length - 3].name}</h5>
                        </div>
                    </div>
                    <div className="h-full w-1/3 flex items-center justify-center">
                        <p className="text-td text-xs">{categories[categories.length - 3].description}</p>
                    </div>
                    <div className="h-full w-1/3 flex items-center justify-center">
                        {
                            categories[categories.length - 3].isActive
                            ?
                            <button type="button" className="bg-green-200 flex flex-row items-center justify-center h-2/3 w-1/2 rounded-4xl gap-x-1">
                                <IconCheck className="text-green-600" size={16} />
                                <p className="text-xs text-green-600">فعال</p>
                            </button>
                            :
                            <button type="button" className="bg-red-200 flex flex-row items-center justify-center h-2/3 w-1/2 rounded-4xl gap-x-1">
                                <IconCheck className="text-red-600" size={16} />
                                <p className="text-xs text-red-600">غیر فعال</p>
                            </button>
                        }
                    </div>
                </div>
            </div>

            
            <Dialog open={open} onClose={handleClickToggleModal} className={"border"}>

                <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
                

                <div className="fixed inset-0 flex items-center justify-center p-4">
                    <DialogPanel className={"w-full max-w-md rounded-lg bg-bgc p-6 shadow-bar h-100"}>
                        <DialogTitle className={"text-lg text-pr font-semibold"}>ایجاد دسته بندی جدید</DialogTitle>

                        <form onSubmit={handleSubmitCreateCategory} className="w-full h-11/12 flex flex-col p-2 gap-y-2">
                            <input required type="text" placeholder="نام دسته بندی" className="bg-frc h-9 px-3 rounded-lg text-th outline-none" value={categoryName} onChange={handleChangeCategoryName} />
                            <textarea className="bg-frc h-25 w-full rounded-lg resize-none text-t outline-none px-3 py-1" placeholder="توضیحات" value={categoryDescription} onChange={handleChangeCategoryDescription}  />
                            <div className="w-full h-25 flex flex-row items-center justify-start gap-2 px-4">
                                <label className="w-1/4 aspect-square bg-frc cursor-pointer rounded-lg flex items-center justify-center p-5">
                                    {
                                        !icon
                                        ?
                                            <>
                                                <IconImageInPicture className="w-full h-full text-t" />
                                                <input type="file" accept=".svg,image/svg+xml" onChange={handleChangeUploadIcon} className="hidden" />
                                            </>
                                        :
                                            <div className="w-full h-full flex items-center justify-center">
                                                <img src={image} alt="icon" />
                                                <button className="absolute -translate-x-8 translate-y-8" onClick={handleClickEmptyIcon}>
                                                    <IconRefreshDot className="text-td" size={18} />
                                                </button>
                                            </div>
                                    }
                                </label>
                                <div className="flex h-full w-3/4 flex-row items-center justify-center gap-x-3">
                                    <input type="checkbox" checked={isChecked} onChange={handleChangeToggleCheck} className="cursor-pointer h-full border accent-acc w-4" />
                                    <span className="text-th">فعال</span>
                                </div>
                            </div>
                            <div className="w-full h-11 flex flex-row items-center justify-center gap-2 p-1">
                                <button type="submit" className="bg-pr w-1/2 h-full rounded-lg text-white shadow-raised-sm transition duration-300 hover:opacity-80">ایجاد</button>
                                <button type="button" onClick={handleClickToggleModal} className="bg-sec w-1/2 h-full rounded-lg text-thmg shadow-raised-sm transition duration-300 hover:opacity-80">انصراف</button>
                            </div>
                        </form>
                    </DialogPanel>
                </div>
            </Dialog>

        </section>
    )
}

export default DashboardPage