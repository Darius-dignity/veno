import { IconExclamationCircle, IconFaceIdError, IconHome, IconZoomReset } from "@tabler/icons-react"
import { Link } from "react-router-dom"

const CategoriesError = ({ error, resetErrorBoundary }) => {
  
  return (
    <section className="w-full h-[88vh] flex flex-col justify-center items-center p-2 gap-1">
      <div className="w-full h-2/3 flex flex-col items-center justify-satrt gap-y-3 p-2">
        <div className="w-1/3 aspect-square flex flex-col items-center justify-center rounded-full shadow-raised p-4">
          <IconFaceIdError className="w-full h-full text-sec" />
        </div>
        <div className="w-full h-full flex flex-col items-center justify-center py-2 px-4 gap-1">
          <div className="w-full h-1/2 flex flex-row items-center justify-center gap-x-1">
            <IconExclamationCircle size={30} className="text-pr" />
            <h2 className="text-3xl text-pr">خطا!</h2>
          </div>
          <div className="w-full h-1/2 flex flex-row items-center justify-center">
            <h2 className="text-th font-semibold">{error?.message}</h2>
          </div>
        </div>
      </div>
      <div className="w-full h-1/3 flex flex-row items-center justify-center gap-x-2">
        <Link to={"/"} className="flex flex-row items-center justify-center gap-x-1 bg-sec w-24 h-10 rounded-xl shadow-raised text-thmg p-1 transition duration-300 hover:opacity-80">
          <IconHome size={20} />
          <p className="text-sm">منو</p>
        </Link>
        <button type="button" onClick={resetErrorBoundary} className="flex flex-row items-center justify-center gap-x-1 bg-pr w-40 h-10 rounded-xl shadow-raised text-white p-1 transition duration-300 hover:opacity-80">
          <IconZoomReset size={20} />
          <p className="text-sm">تلاش دوباره</p>
        </button>
      </div>
    </section>
  )
}

export default CategoriesError