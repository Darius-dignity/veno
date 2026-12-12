import { IconArrowRight, IconBowlSpoon, IconPlus, IconTagDollar, IconBurger, IconImageGeneration, IconImageInPicture, IconX, IconRefreshDot } from "@tabler/icons-react"
import { useState } from "react"
import { useParams, useNavigate, Link } from "react-router-dom"
import useSWR from "swr"
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react"
import axios from "axios"
import { toast } from "sonner"

const ItemsPage = () => {

  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  const { categoryId } = useParams()
  const { data: fetchedCategory } = useSWR(`/api/categories/${categoryId}`)
  const { data: items, mutate } = useSWR("/api/items")
  const { data: categories = [] } = useSWR("/api/categories")
  const categoryItems = items.filter(item => item.category === categoryId)

  const [name, setName] = useState("")
  const [price, setPrice] = useState(0)
  const [category, setCategory] = useState("")
  const [description, setDescription] = useState("")
  const [isAvailable, setIsAvailable] = useState(false)
  const [image, setImage] = useState(null)
  const [preview, setPreview] = useState(null)

  function handleClickToggleModal() {
    setOpen(prev => !prev)
  }

  function handleClickBack() {
    navigate(-1)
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

  function handleClickToggleEnability() {
    setIsAvailable(!isAvailable)
  }

  function handleChangeImage(e) {
    let file = e.target.files[0]
    setImage(file)
    if(file) {
      setPreview(URL.createObjectURL(file))
    }
  }

  function handleClickResetImage() {
    setImage(null)
    setPreview(null)
  }

  async function handleSubmitCreateItem(e) {
    e.preventDefault()
    const formData = new FormData()
    try {
      formData.append("name", name)
      formData.append("description", description)
      formData.append("price", price)
      // Only send an image when a file was really chosen (null would be sent as the text "null")
      if (image) formData.append("image", image)
      formData.append("isAvailable", isAvailable)
      // The select shows categoryId when `category` is still "", so send the same value it shows
      formData.append("category", category || categoryId)

      await axios.post("/api/items", formData)

      setName("")
      setDescription("")
      setPrice(0)
      setCategory("")
      setIsAvailable(false)
      setImage(null)
      setPreview(null)
      setOpen(false)

      await mutate()

      toast.success("یک آیتم ایجاد شد")
    } catch (error) {
      toast.error("خطا در ایجاد آیتم")
    }
  }

  return (
    <section className="w-full h-full flex flex-col justify-center items-center">

      <Dialog open={open} onClose={handleClickToggleModal}>
          <div className="fixed inset-0 bg-black/60" aria-hidden="true" />
          
          <div className="fixed inset-0 flex items-center justify-center p-4">

              <DialogPanel className={"w-full max-w-md rounded-lg bg-bgc p-6 shadow-bar h-100"}>
                  <DialogTitle className={"text-lg font-semibold text-pr"}>آیتم جدید</DialogTitle>
                  <form onSubmit={handleSubmitCreateItem} className="w-full h-11/12 flex flex-col gap-1 overflow-y-scroll">
                      <h3 className="text-th mt-2">نام</h3>
                      <div className="flex flex-row w-full h-9 bg-frc items-center justify-start shadow-inset rounded-lg px-2 gap-x-2">
                          <IconBurger className="text-pr" size={22} />
                          <input type="text" value={name} onChange={handleChangeName} className="w-full text-t outline-none" />
                      </div>
                      <div className="flex flex-row justify-center items-center gap-x-3 mt-2 w-full">
                          <div className="flex flex-col justify-center items-start gap-y-1">
                              <h3 className="text-th">قیمت</h3>
                              <div className="flex flex-row w-full h-9 bg-frc items-center justify-start shadow-inset rounded-lg px-2 gap-x-2">
                                  <IconTagDollar className="text-pr" size={22} />
                                  <input type="number" value={price} onChange={handleChangePrice} className="w-full text-t outline-none font-semibold" />
                              </div>
                          </div>
                          <div className="flex flex-col justify-center items-start gap-y-1">
                              <h3 className="text-th">دسته بندی</h3>
                              <div className="flex flex-row w-full h-9 bg-frc items-center justify-start shadow-inset rounded-lg px-2">
                                  <IconBowlSpoon className="text-pr" size={22} />
                                  <select value={category || categoryId} onChange={handleChangeCategory} className="w-full text-t outline-none" >
                                      {
                                          categories.map(cat => <option key={cat.id} value={cat.id} className="bg-bgc">{cat.name}</option>)
                                      }
                                  </select>
                              </div>
                          </div>
                      </div>
                      <div className="w-full h-26 flex flex-col justify-start items-start mt-2 gap-1">
                          <h3 className="text-th">توضیحات</h3>
                          <textarea value={description} onChange={handleChangeDescription} className="w-full h-18 resize-none bg-frc rounded-lg shadow-inset outline-none px-2 py-1 text-th"/>
                      </div>
                      <div className="w-full h-16 flex flex-row items-center justify-center gap-x-1 mt-2">
                          <div className="w-1/2 h-full flex flex-col items-start justify-center">
                              <h3 className="text-th">فعال</h3>
                              <h5 className="text-td text-xs">در منوی مشتریان نشان داده می شود</h5>
                          </div>
                          <div className="w-1/2 h-full flex flex-row items-center justify-end p-1">
                              <button type="button" onClick={handleClickToggleEnability} className="bg-frc w-12 h-6 flex flex-row justify-end items-center rounded-full shadow-inset p-0.5 transition duration-300 hover:opacity-80">
                                  <div className={`h-full aspect-square rounded-full shadow-raised-sm transition duration-300 ${isAvailable ? "bg-pr" : "bg-sec translate-x-6"}`}></div>
                              </button>
                          </div>
                      </div>
                      <div className="w-full flex flex-row justify-center items-center p-2 gap-3">
                        {
                          !image
                          ?
                          <label className="border-gray-600 border-3 border-dashed rounded-xl shadow-inset bg-frc w-40 aspect-square flex flex-col justify-center items-center text-sec cursor-pointer transition duration-300 hover:opacity-80">
                              <input type="file" accept=".svg,.webp,image/svg+xml,image/webp" hidden onChange={handleChangeImage} />
                              <IconImageInPicture size={70} />
                              <div className="flex flex-row items-center justify-center gap-x-1">
                                  <p className="text-td text-xs">برای آپلود عکس</p>
                                  <p className="text-xs text-pr">کلیک کنید</p>
                              </div>
                          </label>
                          :
                          <div className="bg-frc w-full h-30 flex flex-row justify-center items-center p-1 gap-1 rounded-xl">
                              <div className="w-1/2 h-full flex items-center justify-center rounded-md border border-slate-500 p-1">
                                  <img src={preview} alt="item image" className="object-contain" />
                              </div>
                              <div className="w-1/2 h-full flex items-center justify-center text-th">
                                  <button type="button" onClick={handleClickResetImage} className="rounded-full w-12 aspect-square flex items-center justify-center shadow-lg">
                                      <IconRefreshDot size={35} />
                                  </button>
                              </div>
                          </div>
                        }
                      </div>
                      <div className="flex flex-row h-full gap-2 p-2">
                          <button type="submit" className="w-1/2 h-full flex items-center justify-center flex-row gap-x-1 text-white bg-pr rounded-lg py-2 shadow-raised transition duration-300 hover:opacity-80">
                              <IconPlus size={18} />
                              <p>ایجاد</p>
                          </button>
                          <button type="button" onClick={handleClickToggleModal} className="w-1/2 h-full flex items-center justify-center flex-row gap-x-1 text-white bg-sec rounded-lg py-2 shadow-raised transition duration-300 hover:opacity-80">
                              <IconX size={18} />
                              <p>انصراف</p>
                          </button>
                      </div>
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
                <h2 className="text-th font-semibold text-xl">{fetchedCategory.name}</h2>
            </div>
            <div className="w-4/12 h-full flex items-center justify-center p-2">
                <button type="button" onClick={handleClickToggleModal} className="flex flex-row items-center justify-center gap-x-1 bg-pr w-full h-full rounded-xl shadow-raised text-white transition duration-300 hover:opacity-80">
                    <IconPlus size={20} />
                    <p>جدید</p>
                </button>
            </div>
        </div>

        <div className="w-full h-full grid grid-cols-3 gap-2 p-2">
            {
              categoryItems.map(categoryItem => (
                <Link to={`/dashboard/items/edit/${categoryItem.id}`} key={categoryItem.id} className="bg-bgc h-56 shadow-raised rounded-xl flex flex-col items-center justify-start transition duration-300 hover:opacity-80">
                    <div className="w-full aspect-square flex items-center justify-center">
                        <img src={categoryItem.image || "/images/statics/category.svg"} alt="item image" className="object-contain rounded-t-xl" />
                    </div>
                    <div className="w-full h-full flex flex-col items-center justify-center">
                        <p className="text text-t font-semibold">{categoryItem.name}</p>
                        <p className="text-sm text-green-600 font-semibold">{categoryItem.price} تومان</p>
                    </div>
                </Link>
              ))
            }
        </div>

    </section>
  )
}

export default ItemsPage