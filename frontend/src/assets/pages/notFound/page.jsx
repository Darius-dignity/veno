import { IconArrowRight, IconCompass, IconHome } from "@tabler/icons-react"
import { Link, useNavigate } from "react-router-dom"

const NotFound = () => {

  const navigate = useNavigate()

  function handleClickBack() {
    navigate(-1)
  }

  return (
    <section className="w-full h-[88vh] flex flex-col justify-center items-center">
        <div className="w-full h-2/3 flex flex-col justify-center items-center gap-y-1">
            <div className="bg-bgc w-1/4 aspect-square rounded-full flex items-center justify-center shadow-raised">
                <IconCompass className="w-1/2 h-1/2 text-pr" />
            </div>
            <h1 className="text-pr text-8xl font-bold">
                404
            </h1>
            <h3 className="text-th text-2xl font-semibold">صفحه پیدا نشد</h3>
            <p className="text-xs font-semibold text-t mt-2">صفحه ای که به دنبال آن هسنید وجود ندارد</p>
            <p className="text-xs font-semibold text-t">یا به جای دیگر منتقل شده است</p>
        </div>
        <div className="h-1/3 w-full flex flex-col justify-center items-center gap-1">
            <p className="text-sm text-th font-semibold">بگذارید شما را به منو هدایت کنیم</p>
            <div className="w-full h-1/2 flex flex-row items-center justify-center gap-x-2">
                <button type="button" onClick={handleClickBack} className="flex flex-row items-center justify-center gap-x-1 bg-thmg w-28 h-10 text-th rounded-xl shadow-raised transition duration-300 hover:opacity-80">
                    <IconArrowRight size={22} />
                    <p className="text-sm font-semibold">بازگشت</p>
                </button>
                <Link to={"/"} className="flex flex-row items-center justify-center gap-x-1 bg-pr w-40 h-10 text-white rounded-xl shadow-raised transition duration-300 hover:opacity-80">
                    <IconHome size={22} />
                    <p className="text-sm font-semibold">بازشگت به خانه</p>
                </Link>
            </div>
        </div>
    </section>
  )
}

export default NotFound