import { useNavigate, useParams } from "react-router-dom"
import useSWR from "swr"
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import { IconArrowRight, IconBowl, IconBurger, IconDeviceFloppy, IconRefreshDot, IconCheck, IconTagDollar, IconTrash, IconUpload, IconX } from "@tabler/icons-react"
import { useState } from "react"
import { toast } from "sonner"
import axios from "axios"

const ItemPage = () => {

    const { itemId } = useParams()
    const { data: item } = useSWR(`/api/items/${itemId}`)
    const { data: categories } = useSWR("/api/categories")

    const navigate = useNavigate()

    const [open, setOpen] = useState(false)
    const [name, setName] = useState(item.name)
    const [price, setPrice] = useState(item.price)
    const [category, setCategory] = useState(item.category)
    const [description, setDescription] = useState(item.description)
    const [isAvailable, setIsAvailable] = useState(item.isAvailable)
    const [image, setImage] = useState(item.image)
    const [preview, setPreview] = useState(item.image)

    function handleClickBack() {
      navigate(-1)
    }

    function handleClickToggleModal() {
      setOpen(!open)
    }

    function handleChangeName(e) {
      setName(e.target.value)
    }

    function handleChangePrice(e) {
      setPrice(e.target.value)
    }

    function handleChangeCategory(e) {
      setCategory(e.target.value)
    }

    function handleChangeDescription(e) {
      setDescription(e.target.value)
    }

    function handleClickIsAvailable(e) {
      setIsAvailable(!isAvailable)
    }

    function handleChangeImage(e) {
      let file = e.target.files[0]
      setImage(file)
      if(file) {
        setPreview(URL.createObjectURL(file))
      }
    }

    function handleClickClearImage() {
      setPreview(null)
      setImage(null)
    }

    async function handleSubmitSaveChanges(e) {
      e.preventDefault()
      try {
        const formData = new FormData()
        formData.append("name", name)
        formData.append("price", price)
        formData.append("description", description)
        formData.append("category", category)
        formData.append("isAvailable", isAvailable)

        // image is a File only when a new picture was chosen. Otherwise it is the
        // old picture's URL (a string) or null, and the server takes the picture
        // only from a real file, so never send those.
        if (image instanceof File) {
          formData.append("image", image)
        } else if (!image && item.image) {
          // The picture was cleared (and no new one chosen): tell the server to delete it
          formData.append("removeImage", true)
        }

        await axios.patch(`/api/items/${itemId}`, formData)
        toast.success("با موفقیت ذخیره شد")

        navigate(-1)
      } catch (error) {
        toast.error("خطا در ذخیره تغییرات")
      }
    }

    async function handleSubmitDeleteItem(e) {
      e.preventDefault()
      try {
        await axios.delete(`/api/items/${itemId}`)
        toast.success("با موفقیت حذف شد")
        navigate(-1)
      } catch (error) {
        toast.error("خطا در حذف آیتم")
      }
    }

    return (
      <section className="w-full h-full flex flex-col items-center justify-center p-1">

        <Dialog open={open} onClose={handleClickToggleModal}>
            <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
              
            <div className="fixed inset-0 flex items-center justify-center p-4">

                <DialogPanel className={"w-full max-w-md rounded-lg bg-bgc p-6 shadow-bar h-35"}>
                    <DialogTitle className={"text-lg text-th font-semibold"}>آیا از حذف آیتم {item.name} اطمینان دارید؟</DialogTitle>
                    <form onSubmit={handleSubmitDeleteItem} className="w-full h-full flex flex-row justify-center items-center gap-x-2 p-2">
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

        <div className="w-full flex flex-row h-14 items-center justify-center">
          <div className="h-full w-2/12 flex flex-col items-center justify-center p-2">
            <button type="button" onClick={handleClickBack} className="bg-bgc h-full aspect-square flex flex-col items-center justify-center rounded-xl shadow-raised transition duration-300 hover:opacity-80">
              <IconArrowRight className="text-sec" />
            </button>
          </div>
          <div className="h-full w-6/12 flex flex-col justify-center items-start">
            <h2 className="text-th font-semibold text-xl">{item.name}</h2>
          </div>
          <div className="h-full w-4/12 flex flex-col items-center justify-center">
            <button type="button" onClick={handleClickToggleModal} className="bg-red-500 w-32 h-9 rounded-xl flex flex-row items-center justify-center shadow-raised text-white gap-x-1 transition duration-300 hover:opacity-80">
              <IconTrash size={20} />
              <p>حدف</p>
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmitSaveChanges} className="w-full h-full flex flex-col justify-center items-start p-2 gap-3 bg-bgc rounded-xl">
          <div className="w-full h-18 flex flex-row gap-x-3">
            <div className="w-1/2 h-full flex flex-col justify-start items-start gap-y-2">
              <h3 className="text-th">نام</h3>
              <div className="bg-frc flex flex-row items-center justify-start gap-x-2 h-8 w-full shadow-inset rounded-lg p-1">
                <IconBurger size={24} className="text-pr" />
                <input type="text" value={name} onChange={handleChangeName} className="outline-none text-th w-full" />
              </div>
            </div>
            <div className="w-1/2 h-full flex flex-col justify-start items-start gap-y-2">
              <h3 className="text-th">قیمت (تومان)</h3>
              <div className="bg-frc flex flex-row items-center justify-start gap-x-2 h-8 w-full shadow-inset rounded-lg p-1">
                <IconTagDollar size={24} className="text-pr" />
                <input type="number" value={price} onChange={handleChangePrice} className="outline-none text-th font-semibold w-full" />
              </div>
            </div>
          </div>
          <div className="w-full h-18 flex flex-col justify-start items-start gap-1">
            <h3 className="text-th">دسته بندی</h3>
            <div className="w-full h-8 shadow-inset bg-frc rounded-lg px-2 flex flex-row justify-start items-center gap-x-2">
              <IconBowl size={24} className="text-pr" />
              <select value={category} onChange={handleChangeCategory} className="w-full text-th outline-none">
                {
                  categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)
                }
              </select>
            </div>
          </div>
          <div className="w-full h-28 flex flex-col justify-start items-start gap-y-1">
            <h3 className="text-th">توضیحات</h3>
            <textarea value={description} onChange={handleChangeDescription} className="w-full h-24 bg-frc resize-none rounded-lg shadow-inset py-2 px-1 outline-none text-th" />
          </div>
          <div className="w-full h-14 flex flex-row gap-x-1 p-1">
            <div className="w-1/2 h-full flex flex-col justify-center items-start">
              <h3 className="text-th">فعال</h3>
              <p className="text-td text-xs">به مشتریان در منو نشان داده می شود.</p>
            </div>
            <div className="w-1/2 h-full flex flex-col items-end justify-center">
              <button type="button" onClick={handleClickIsAvailable} className="h-6 w-12 bg-frc rounded-full shadow-inset p-0.5 flex flex-col items-end justify-center transition duration-300 hover:opacity-80">
                <div className={`shadow-raised-sm h-full aspect-square rounded-full transition duration-300 ${isAvailable ? "bg-pr" : "bg-sec translate-x-6"}`} />
              </button>
            </div>
          </div>
          <div className="w-full h-full flex flex-col gap-y-1 justify-start items-start">
            <div className="w-full h-8 flex flex-row items-center justify-start gap-x-1">
              <h3 className="text-th">عکس</h3>
              <p className="text-tm text-xs">(تا سقف 200 کیلو بایت فرمت svg یا webp)</p>
            </div>
            {
              !image
              ?
                <label className="border-3 border-gray-600 border-dashed rounded-xl shadow-inset bg-frc w-full h-48 flex flex-col justify-center items-center p-4 cursor-pointer transition duration-300 hover:opacity-80">
                  <input type="file" accept=".svg,.webp,image/svg+xml,image/webp" hidden onChange={handleChangeImage} />
                  <IconUpload size={60} className="text-sec" />
                  <div className="w-full h-10 flex flex-row gap-x-1 justify-center items-center px-2">
                    <p className="text-td text-sm">برای آپلود عکس</p>
                    <p className="text-pr text-sm">کلیک کنید</p>
                  </div>
                </label>
              :
                <div className="rounded-xl bg-frc w-full h-48 flex flex-row justify-center items-center p-4 cursor-pointer">
                  <div className="border-2 border-thmg rounded-md w-1/2 h-full p-1 flex flex-col items-center justify-center">
                    <img src={preview} alt="item image" className="object-contain h-full aspect-square rounded-md" />
                  </div>
                  <div className="w-1/2 h-full flex flex-col items-center justify-center p-2 gap-y-6 text-sm">
                    <p className="text-td">عکس بار گذاری شد</p>
                    <button type="button" onClick={handleClickClearImage}>
                      <IconRefreshDot size={40} className="text-th shadow-raised rounded-full p-1 transition duration-300 hover:opacity-80" />
                    </button>
                  </div>
                </div>
            }
            <div className="w-full h-14 flex flex-row items-center justify-center gap-2 p-1">
              <button type="submit" className="w-1/2 h-10 flex flex-row items-center justify-center gap-x-1 rounded-xl shadow-raised bg-pr text-white transition duration-300 hover:opacity-80">
                <IconDeviceFloppy size={20} />
                <p>ذخیره</p>
              </button>
              <button type="button" onClick={handleClickBack} className="w-1/2 h-10 flex flex-row items-center justify-center gap-x-1 rounded-xl shadow-raised bg-sec text-thmg transition duration-300 hover:opacity-80">
                <IconX size={20} />
                <p>انصراف</p>
              </button>
            </div>
          </div>
        </form>
      </section>
    )
}

export default ItemPage