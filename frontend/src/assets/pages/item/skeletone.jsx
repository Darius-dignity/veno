import Skeleton from "react-loading-skeleton"

const ItemSkeleton = () => {
  return (
    <section className="w-full h-full flex flex-col justify-center items-center">

      <div className="w-full h-14 flex flex-row">
        <div className="w-2/12 h-full flex items-center justify-center p-2">
          <Skeleton width={40} height={40} borderRadius={10} />
        </div>
        <div className="w-6/12 h-full flex items-center justify-start px-2">
          <Skeleton width={100} height={30} />
        </div>
        <div className="w-4/12 h-full flex items-center justify-center p-2">
          <Skeleton width={150} height={40} borderRadius={10} />  
        </div>
      </div>

      <div className="bg-bgc w-full h-full p-2 flex flex-col justify-center items-center gap-2">
        <div className="w-full h-20 flex flex-row items-center justify-center gap-x-2">
          <div className="h-full w-1/2 p-1 flex flex-col justify-start items-start">
            <Skeleton width={50} />
            <Skeleton width={230} height={28} borderRadius={10} />
          </div>
          <div className="h-full w-1/2 p-1 flex flex-col justify-start items-start">
            <Skeleton width={50} />
            <Skeleton width={230} height={28} borderRadius={10} />
          </div>
        </div>
        <div className="w-full h-fit p-1">
          <Skeleton width={50} />
          <Skeleton className="w-full" height={28} borderRadius={10} />
        </div>
        <div className="w-full h-fit p-1">
          <Skeleton width={50} />
          <Skeleton className="w-full" height={80} borderRadius={10} />
        </div>
        <div className="w-full h-fit p-1 flex flex-row items-center justify-center gap-x-1">
          <div className="h-18 w-1/2 flex flex-col justify-center items-start">
            <Skeleton width={50} />
            <Skeleton width={150} height={10} />
          </div>
          <div className="h-18 w-1/2 flex flex-col justify-center items-end p-2">
            <Skeleton width={60} height={28} borderRadius={50} />
          </div>
        </div>
        <div className="w-full h-48 p-2 gap-y-1">
          <Skeleton width={250} />
          <Skeleton height={150} borderRadius={10} />
        </div>
        <div className="w-full h-14 flex flex-row items-center justify-center p-2 gap-2">
          <div className="h-full w-1/2">
            <Skeleton className="h-full" borderRadius={10} />
          </div>
          <div className="h-full w-1/2">
            <Skeleton className="h-full" borderRadius={10} />
          </div>
        </div>
      </div>
    </section>
  )
}

export default ItemSkeleton