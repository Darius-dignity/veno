import Skeleton from "react-loading-skeleton"

const SkeletonPage = () => {
  return (
    <section className="w-full h-full flex flex-col p-2">

      <div className="w-full h-14 flex flex-row">
        <div className="w-2/12 h-full flex items-center justify-center p-2">
          <Skeleton width={40} height={40} borderRadius={10} />
        </div>
        <div className="w-6/12 h-full flex items-center justify-start px-2">
          <Skeleton width={160} height={30} />
        </div>
        <div className="w-4/12 h-full flex items-center justify-center p-2">
          <Skeleton width={140} height={40} borderRadius={10} />
        </div>
      </div>

      <div className="w-full h-109 flex flex-col bg-bgc rounded-lg shadow-raised mt-4 p-2">
        <div className="mt-10 px-2">
          <Skeleton width={80} height={25} />
        </div>
        <div className="w-full h-12 p-2">
          <Skeleton className="w-full h-full flex justify-center items-center" borderRadius={10} />
        </div>
        <div className="mt-6 px-2">
          <Skeleton width={80} height={25} />
        </div>
        <div className="w-full h-24 p-2">
          <Skeleton className="w-full h-full" borderRadius={10} />
        </div>
        <div className="w-full h-24 mt-4 p-2 flex flex-row justify-center items-center gap-x-1">
          <div className="w-1/2 h-full">
            <Skeleton width={50} height={25} />
            <Skeleton />
          </div>
          <div className="w-1/2 h-full flex items-start justify-end p-2">
            <Skeleton width={50} height={25} borderRadius={50} />
          </div>
        </div>
        <div className="w-full h-20">
          <Skeleton className="h-full w-full flex items-center justify-center" borderRadius={10} />
        </div>
      </div>

    </section>
  )
}

export default SkeletonPage
