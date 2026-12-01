import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { IconArrowRight, IconCheck, IconCross, IconDeviceFloppy, IconImageInPicture, IconRefreshDot, IconTrash, IconUpload, IconX } from "@tabler/icons-react"
import axios from "axios"
import { useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { toast } from "sonner"
import useSWR from "swr"

const CategoryPage = () => {

    const { categoryId } = useParams()
    const { data: category } = useSWR(`/api/categories/${categoryId}`)

    const [open, setOpen] = useState(false)
    const [name, setName] = useState(category.name)
    const [description, setDescription] = useState(category.description)
    const [isActive, setIsActive] = useState(category.isActive)
    const [icon, setIcon] = useState(category.icon)
    const [preview, setPreview] = useState(category.icon)

    const navigate = useNavigate()

    function handleClickBack() {
        navigate(-1)
    }

    async function handleSubmitEditCategory(e) {
        e.preventDefault()
        try {
            const formData = new FormData()
            formData.append("name", name)
            formData.append("description", description)
            formData.append("isActive", isActive)
            formData.append("icon", icon)
            await axios.patch(`/api/categories/${category.id}`, formData)
            toast.success("دسته بندی با موفقیت ویرایش شد")
            navigate(-1)
        } catch (error) {
            toast.error("خطا در ویرایش دسته بندی")
        }
    }

    async function handleSubmitDeleteCategory(e) {
        e.preventDefault()
        try {
            await axios.delete(`/api/categories/${category.id}`)
            toast.success("دسته بندی با موفقیت حذف شد")
            navigate(-1)
        } catch (error) {
            toast.error("خطا در ویرایش دسته بندی")
        }
    }

    function handleChangeName(e) {
        setName(e.target.value)
    }

    function handleChnageDescription(e) {
        setDescription(e.target.value)
    }

    function handleClickEnableDisableActiveness() {
        setIsActive(prev => !prev)
    }

    function handleChangeUploadIcon(e) {
        let file = e.target.files[0]
        setIcon(file)
        if(file) {
            setPreview(URL.createObjectURL(file))
            toast.success("عکس به عنوان آیکون بارگذاری شد")
        }
    }

    function handleClickClearIcon() {
        setIcon(null)
        setPreview(null)
    }

    function handleClickToggleModal() {
        setOpen(prev => !prev)
    }

    return (
        <section className="w-full h-full flex flex-col p-2">

            <Dialog open={open} onClose={handleClickToggleModal}>
                <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
                    

                <div className="fixed inset-0 flex items-center justify-center p-4">

                    <DialogPanel className={"w-full max-w-md rounded-lg bg-bgc p-6 shadow-bar h-35"}>
                        <DialogTitle className={"text-lg text-th font-semibold"}>آیا از حذف دسته بندی {category.name} اطمینان دارید؟</DialogTitle>
                        <form onSubmit={handleSubmitDeleteCategory} className="w-full h-full flex flex-row justify-center items-center gap-x-2 p-2">
                            <button type="button" onClick={handleClickToggleModal} className="w-1/2 h-10 rounded-xl shadow-raised flex flex-row items-center justify-center bg-sec text-thmg gap-x-1 transition duration-300 hover:opacity-80">
                                <IconX size={22} />
                                <p>خیر</p>
                            </button>
                            <button type="submit" className="w-1/2 h-10 rounded-xl shadow-raised flex flex-row items-center justify-center bg-red-500 text-white gap-x-1 transition duration-300 hover:opacity-80">
                                <IconCheck size={22} />
                                <p>بله</p>
                            </button>
                        </form>
                    </DialogPanel>
                </div>
            </Dialog>
            
            <div className="w-full h-14 flex flex-row">
                <div className="w-2/12 h-full flex items-center justify-center p-2">
                    <button type="button" onClick={handleClickBack} className="bg-bgc shadow-raised rounded-xl h-full aspect-square flex items-center justify-center text-t transition duration-300 hover:opacity-80">
                        <IconArrowRight />
                    </button>
                </div>
                <div className="w-6/12 h-full flex items-center justify-start px-2">
                    <h2 className="text-th font-semibold text-xl">ویرایش دسته بندی</h2>
                </div>
                <div className="w-4/12 h-full flex items-center justify-center p-2">
                    <button type="button" onClick={handleClickToggleModal} className="w-full h-full bg-red-500 text-white flex flex-row items-center justify-center gap-x-2 rounded-xl shadow-raised transition duration-300 hover:opacity-80">
                        <IconTrash size={20} />
                        <p>حذف</p>
                    </button>
                </div>
            </div>

            <div className="w-full h-full flex flex-col bg-bgc rounded-lg shadow-raised mt-4 p-2">
                <form onSubmit={handleSubmitEditCategory} className="w-full h-full flex flex-col items-start justify-start p-2">
                    <h4 className="mt-4 text-th font-semibold text-lg">نام</h4>
                    <input type="text" required name="name" value={name} onChange={handleChangeName} className="w-full shadow-inset rounded-xl h-9 bg-frc mt-2 outline-none px-4 text-th" />
                    <h4 className="mt-4 font-semibold text-th text-lg">توضیحات</h4>
                    <textarea name="description" value={description} onChange={handleChnageDescription} className="bg-frc w-full h-20 mt-2 rounded-xl shadow-inset resize-none outline-none px-4 py-2 text-t" />
                    <div className="w-full h-18 flex flex-row p-1 justify-center items-center gap-1">
                        <div className="w-2/3 h-full flex flex-col gap-1 justify-center items-start px-4">
                            <h4 className="font-semibold text-th">فعال</h4>
                            <h6 className="text-xs text-td">این دسته بندی را در منوی مشتریان نشان می دهد</h6>
                        </div>
                        <div className="w-1/3 h-full flex flex-col items-end justify-center p-2">
                            <button type="button" onClick={handleClickEnableDisableActiveness} className="bg-frc w-12 h-6 rounded-full shadow-inset flex flex-col justify-center p-0.5 transition duration-300 items-start hover:opacity-80">
                                <div className={`h-full aspect-square rounded-full shadow-raised-sm transition duration-300 ${isActive ? "bg-pr -translate-x-6" : "bg-sec"}`}></div>
                            </button>
                        </div>
                    </div>
                    <h4 className="mt-4 text-th font-semibold text-sm">آیکون (فقط SVG یا WEBP قبول می کند)</h4>
                    <label className={`w-full h-50 rounded-xl bg-frc flex flex-col items-center justify-center gap-y-2 cursor-pointer mt-2 shadow-inset hover:opacity-80 ${!icon && "border-dashed border-gray-600 border-2"}`}>
                        {
                            !icon
                            ?
                                <>
                                    <input type="file" accept=".svg,.webp,image/svg+xml,image/webp" hidden onChange={handleChangeUploadIcon} />
                                    <IconUpload className="text-td" size={60} />
                                    <div className="flex flex-row items-center justify-center gap-x-1">
                                        <p className="text-xs text-td">برای ارسال عکس</p>
                                        <p className="text-xs text-pr">لمس کنید</p>
                                    </div>
                                </>
                            :   
                                <>
                                    <div className="w-full h-full flex flex-row items-center justify-start p-1 gap-x-10">
                                        <img src={preview} alt="icon" className="h-full aspect-square rounded-lg" />
                                        <p className="text-td text-lg">{icon.name}</p>
                                    </div>
                                    <button type="button" onClick={handleClickClearIcon} className="absolute -translate-x-48 translate-y-18 text-th">
                                        <IconRefreshDot size={35} />
                                    </button>
                                </>
                        }
                    </label>
                    <div className="w-full h-14 mt-2 flex flex-row items-center justify-center gap-x-2 p-2">
                        <button type="submit" className="bg-pr w-1/2 h-full rounded-xl flex flex-row items-center justify-center gap-x-1 text-white shadow-raised transition duration-300 hover:opacity-80">
                            <IconDeviceFloppy size={20} />
                            <p>ذخیره</p>
                        </button>
                        <button type="button" onClick={handleClickBack} className="bg-sec w-1/2 h-full rounded-xl flex flex-row items-center justify-center gap-x-1 text-thmg shadow-raised transition duration-300 hover:opacity-80">
                            <IconX size={20} />
                            <p>انصراف</p>
                        </button>
                    </div>
                </form>
            </div>

        </section>
    )
}

export default CategoryPage