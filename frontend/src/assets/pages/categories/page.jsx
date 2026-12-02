import { Link } from "react-router-dom"
import useSWR from "swr"
import useSWRMutation from "swr/mutation"
import axios from "axios"
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { useState } from "react"
import { toast } from "sonner"
import { IconCheck, IconEye, IconFilter, IconImageInPicture, IconPlus, IconRefreshDot } from "@tabler/icons-react"

const CategoriesPage = () => {

    const [open, setOpen] = useState(false)
    const [categoryName, setCategoryName] = useState("")
    const [categoryDescription, setCategoryDescription] = useState("")
    const [isChecked, setIsChecked] = useState(false)
    const [icon, setIcon] = useState(null)
    const [image, setImage] = useState(null)
    const [filter, setFilter] = useState("all")

    const { isMutating, error, data: createdCategory, trigger } = useSWRMutation("/api/categories" , async (url, { arg }) => {
        let response = await axios.post(url, arg)
        return response.data
    })

    const { data: categories, mutate } = useSWR("/api/categories")
    const { data: items } = useSWR("/api/items")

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
        let file = e.target.files[0]
        setIcon(file)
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
            await mutate()
        } catch (error) {
            toast.error(error.message)
        }
    }

    async function handleClickEnableDisableCategory(categoryId, state) {
        try {
            await axios.patch(`/api/categories/${categoryId}`, { isActive: !state })
            toast.success("با موفقیت بروز رسانی شد")
            await mutate()
        } catch (error) {
            toast.error("مشکل در بروز رسانی")
        }
    }

    if(filter == "inactive") {
        return (
            <section className="w-full h-full flex flex-col p-1 min-h-screen">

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

                <div className="w-full h-20 flex flex-row items-center justify-center p-1 gap-1">
                    <div className="w-1/2 h-full flex flex-col items-start justify-center">
                        <h2 className="text-th font-semibold text-xl">دسته بندی ها</h2>
                        <p className="text-td text-xs">دسته بندی هات رو مدیریت کن</p>
                    </div>
                    <div className="w-1/2 h-full flex items-center justify-end p-1">
                        <button type="button" onClick={handleClickToggleModal} className="bg-pr flex flex-row gap-x-2 justify-center items-center w-38 h-9 rounded-xl shadow-raised text-white transition duration-300 hover:opacity-80">
                            <IconPlus size={16} stroke={3} />
                            <p className="text-sm">دسته جدید</p>
                        </button>
                    </div>
                </div>

                <div className="w-full h-14 flex flex-row items-center justify-center gap-x-2 p-2 mt-4">
                    <button onClick={() => setFilter("all")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "all" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconFilter size={16} />
                        <p className="text-sm">همه</p>
                    </button>
                    <button onClick={() => setFilter("active")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "active" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconCheck size={18} />
                        <p className="text-sm">فعال</p>
                    </button>
                    <button onClick={() => setFilter("inactive")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "inactive" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconEye size={18} />
                        <p className="text-sm">غیر فعال</p>
                    </button>
                </div>

                <div className="w-full h-full flex flex-col min-w-96 bg-bgc shadow-bar rounded-xl">
                    <div className="w-full h-14 flex flex-row p-2 gap-1">
                        <div className="w-1/4 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">نام دسته</h5>
                        </div>
                        <div className="w-1/3 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">توضیحات</h5>
                        </div>
                        <div className="w-1/5 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">آیتم ها</h5>
                        </div>
                        <div className="w-1/5 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">وضعیت</h5>
                        </div>
                    </div>
                    <hr className="text-tm opacity-50" />

                    {
                        categories.map(category => (
                            !category.isActive &&
                            <div key={category.id} className="w-full h-14 bg-bgc transition duration-150 hover:bg-frc">
                                <div className="h-full w-full flex flex-row gap-x-1 items-center justify-center">
                                    <Link to={category.id} className="w-1/4 h-full flex flex-row justify-center items-center p-1 gap-x-1">
                                        <div className="w-1/3 aspect-square shadow-inset flex items-center justify-center rounded-xl p-1">
                                            <img src={category.icon || "/public/images/category/category.svg"} alt="category icon" className="object-contain" />
                                        </div>
                                        <div className="w-2/3 h-full flex items-center justify-center">
                                            <p className="text-t text-sm font-semibold">{category.name}</p>
                                        </div>
                                    </Link>
                                    <Link to={category.id} className="w-1/3 h-full flex items-center justify-center">
                                        <p className="text-xs text-td">{category.description}</p>
                                    </Link>
                                    <div to={category.id} className="w-1/6 h-full flex items-center justify-center p-3">
                                        <Link to={`/dashboard/items/${category.id}`} className="w-full h-full shadow-raised text-xs flex items-center justify-center bg-sec text-thmg rounded-lg transition duration-300 hover:opacity-80">
                                            آیتم ها
                                        </Link>
                                    </div>
                                    <div className="w-1/5 h-full flex items-center justify-center">
                                        <button type="button" className="w-1/2 h-6 rounded-full bg-frc p-0.5 shadow-inset flex items-center justify-end" onClick={() => handleClickEnableDisableCategory(category.id, category.isActive)}>
                                            <div className={`h-full aspect-square rounded-full shadow-raised-sm transition duration-300 ${category.isActive ? "bg-pr" : "translate-x-6 bg-sec"}`}></div>
                                        </button>
                                    </div>
                                </div>
                                <hr className="text-tm opacity-50 w-11/12 place-self-center" />
                            </div>
                        ))
                    }
                </div>

            </section>
        )
    }

    if(filter == "active") {
        return (
            <section className="w-full h-full flex flex-col p-1">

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

                <div className="w-full h-20 flex flex-row items-center justify-center p-1 gap-1">
                    <div className="w-1/2 h-full flex flex-col items-start justify-center">
                        <h2 className="text-th font-semibold text-xl">دسته بندی ها</h2>
                        <p className="text-td text-xs">دسته بندی هات رو مدیریت کن</p>
                    </div>
                    <div className="w-1/2 h-full flex items-center justify-end p-1">
                        <button type="button" onClick={handleClickToggleModal} className="bg-pr flex flex-row gap-x-2 justify-center items-center w-38 h-9 rounded-xl shadow-raised text-white transition duration-300 hover:opacity-80">
                            <IconPlus size={16} stroke={3} />
                            <p className="text-sm">دسته جدید</p>
                        </button>
                    </div>
                </div>

                <div className="w-full h-14 flex flex-row items-center justify-center gap-x-2 p-2 mt-4">
                    <button onClick={() => setFilter("all")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "all" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconFilter size={16} />
                        <p className="text-sm">همه</p>
                    </button>
                    <button onClick={() => setFilter("active")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "active" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconCheck size={18} />
                        <p className="text-sm">فعال</p>
                    </button>
                    <button onClick={() => setFilter("inactive")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "inactive" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconEye size={18} />
                        <p className="text-sm">غیر فعال</p>
                    </button>
                </div>

                <div className="w-full h-full flex flex-col min-w-96 bg-bgc shadow-bar rounded-xl">
                    <div className="w-full h-14 flex flex-row p-2 gap-1">
                        <div className="w-1/4 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">نام دسته</h5>
                        </div>
                        <div className="w-1/3 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">توضیحات</h5>
                        </div>
                        <div className="w-1/5 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">آیتم ها</h5>
                        </div>
                        <div className="w-1/5 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">وضعیت</h5>
                        </div>
                    </div>
                    <hr className="text-tm opacity-50" />

                    {
                        categories.map(category => (
                            category.isActive &&
                            <div key={category.id} className="w-full h-14 bg-bgc transition duration-150 hover:bg-frc">
                                <div className="h-full w-full flex flex-row gap-x-1 items-center justify-center">
                                    <Link to={category.id} className="w-1/4 h-full flex flex-row justify-center items-center p-1 gap-x-1">
                                        <div className="w-1/3 aspect-square shadow-inset flex items-center justify-center rounded-xl p-1">
                                            <img src={category.icon || "/public/images/category/category.svg"} alt="category icon" className="object-contain" />
                                        </div>
                                        <div className="w-2/3 h-full flex items-center justify-center">
                                            <p className="text-t text-sm font-semibold">{category.name}</p>
                                        </div>
                                    </Link>
                                    <Link to={category.id} className="w-1/3 h-full flex items-center justify-center">
                                        <p className="text-xs text-td">{category.description}</p>
                                    </Link>
                                    <div to={category.id} className="w-1/6 h-full flex items-center justify-center p-3">
                                        <Link to={`/dashboard/items/${category.id}`} className="w-full h-full shadow-raised text-xs flex items-center justify-center bg-sec text-thmg rounded-lg transition duration-300 hover:opacity-80">
                                            آیتم ها
                                        </Link>
                                    </div>
                                    <div className="w-1/5 h-full flex items-center justify-center">
                                        <button type="button" className="w-1/2 h-6 rounded-full bg-frc p-0.5 shadow-inset flex items-center justify-end" onClick={() => handleClickEnableDisableCategory(category.id, category.isActive)}>
                                            <div className={`h-full aspect-square rounded-full shadow-raised-sm transition duration-300 ${category.isActive ? "bg-pr" : "translate-x-6 bg-sec"}`}></div>
                                        </button>
                                    </div>
                                </div>
                                <hr className="text-tm opacity-50 w-11/12 place-self-center" />
                            </div>
                        ))
                    }
                </div>

            </section>
        )
    }

    if(filter == "all") {
        return (
            <section className="w-full h-full flex flex-col p-1">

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

                <div className="w-full h-20 flex flex-row items-center justify-center p-1 gap-1">
                    <div className="w-1/2 h-full flex flex-col items-start justify-center">
                        <h2 className="text-th font-semibold text-xl">دسته بندی ها</h2>
                        <p className="text-td text-xs">دسته بندی هات رو مدیریت کن</p>
                    </div>
                    <div className="w-1/2 h-full flex items-center justify-end p-1">
                        <button type="button" onClick={handleClickToggleModal} className="bg-pr flex flex-row gap-x-2 justify-center items-center w-38 h-9 rounded-xl shadow-raised text-white transition duration-300 hover:opacity-80">
                            <IconPlus size={16} stroke={3} />
                            <p className="text-sm">دسته جدید</p>
                        </button>
                    </div>
                </div>

                <div className="w-full h-14 flex flex-row items-center justify-center gap-x-2 p-2 mt-4">
                    <button onClick={() => setFilter("all")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "all" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconFilter size={16} />
                        <p className="text-sm">همه</p>
                    </button>
                    <button onClick={() => setFilter("active")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "active" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconCheck size={18} />
                        <p className="text-sm">فعال</p>
                    </button>
                    <button onClick={() => setFilter("inactive")} className={`h-full w-1/3 flex flex-row gap-x-1 items-center justify-center p-2 bg-bgc rounded-xl transition duration-300 hover:opacity-80 ${filter == "inactive" ? "shadow-inset text-pr" : "shadow-raised-sm text-th"}`}>
                        <IconEye size={18} />
                        <p className="text-sm">غیر فعال</p>
                    </button>
                </div>

                <div className="w-full h-full flex flex-col min-w-96 bg-bgc shadow-bar rounded-xl">
                    <div className="w-full h-14 flex flex-row p-2 gap-1">
                        <div className="w-1/4 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">نام دسته</h5>
                        </div>
                        <div className="w-1/3 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">توضیحات</h5>
                        </div>
                        <div className="w-1/5 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">آیتم ها</h5>
                        </div>
                        <div className="w-1/5 h-full flex items-center justify-center">
                            <h5 className="text-td text-sm">وضعیت</h5>
                        </div>
                    </div>
                    <hr className="text-tm opacity-50" />

                    {
                        categories.map(category => (
                            <div key={category.id} className="w-full h-14 bg-bgc transition duration-150 hover:bg-frc">
                                <div className="h-full w-full flex flex-row gap-x-1 items-center justify-center">
                                    <Link to={category.id} className="w-1/4 h-full flex flex-row justify-center items-center p-1 gap-x-1">
                                        <div className="w-1/3 aspect-square shadow-inset flex items-center justify-center rounded-xl p-1">
                                            <img src={category.icon || "/public/images/category/category.svg"} alt="category icon" className="object-contain" />
                                        </div>
                                        <div className="w-2/3 h-full flex items-center justify-center">
                                            <p className="text-t text-sm font-semibold">{category.name}</p>
                                        </div>
                                    </Link>
                                    <Link to={category.id} className="w-1/3 h-full flex items-center justify-center">
                                        <p className="text-xs text-td">{category.description}</p>
                                    </Link>
                                    <div to={category.id} className="w-1/6 h-full flex items-center justify-center p-3">
                                        <Link to={`/dashboard/items/${category.id}`} className="w-full h-full shadow-raised text-xs flex items-center justify-center bg-sec text-thmg rounded-lg transition duration-300 hover:opacity-80">
                                            آیتم ها
                                        </Link>
                                    </div>
                                    <div className="w-1/5 h-full flex items-center justify-center">
                                        <button type="button" className="w-1/2 h-6 rounded-full bg-frc p-0.5 shadow-inset flex items-center justify-end" onClick={() => handleClickEnableDisableCategory(category.id, category.isActive)}>
                                            <div className={`h-full aspect-square rounded-full shadow-raised-sm transition duration-300 ${category.isActive ? "bg-pr" : "translate-x-6 bg-sec"}`}></div>
                                        </button>
                                    </div>
                                </div>
                                <hr className="text-tm opacity-50 w-11/12 place-self-center" />
                            </div>
                        ))
                    }
                </div>

            </section>
        )
    }
    
}

export default CategoriesPage