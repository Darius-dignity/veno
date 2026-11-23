import Skeleton from "react-loading-skeleton"

const HeaderSkeleton = () => {
  return (
    <header className="w-full h-14 flex fixed top-0 flex-row bg-bgc shadow-bar items-center justify-center">
        <div className="w-5/12 h-full flex flex-row items-center justify-center">
            <div className="h-full w-3/12 p-2">
               <Skeleton className="w-full h-full flex items-center justify-center" circle />
            </div>
            <div className="h-full w-3/12 p-2">
                <Skeleton className="w-full h-full flex items-center justify-center" borderRadius={10} />
            </div>
            <div className="h-full w-6/12 p-2">
                <Skeleton className="w-full h-full flex items-center justify-center" borderRadius={10} />
            </div>
        </div>
        <div className="w-4/12 h-full flex items-center justify-center p-2">
                
        </div>
        <div className="w-3/12 h-full flex flex-row-reverse items-center justify-center gap-1">
            <div className="w-5/12 h-full p-2">
                <Skeleton className="h-full aspect-square flex items-center justify-center" borderRadius={50} />
            </div>
            <div className="w-7/12 h-full p-2 self-center">
                <Skeleton className="h-1/2 w-full flex items-center justify-center" borderRadius={5} />
            </div>
        </div>
    </header>
  )
}

export default HeaderSkeleton
