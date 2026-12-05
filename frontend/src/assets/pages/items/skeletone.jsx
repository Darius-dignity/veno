import Skeleton from "react-loading-skeleton"

const ItemsSkeleton = () => {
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

      <div className="w-full h-full grid grid-cols-3 gap-2 p-2">
        <div className="bg-bgc h-56 shadow-raised rounded-xl flex flex-col items-center justify-start transition duration-300 hover:opacity-80">
          <div className="w-full aspect-square items-center justify-center p-8">
            <Skeleton className="w-full aspect-square" borderRadius={100} />
          </div>
          <div className="w-full h-full flex-col items-start justify-start px-2">
            <Skeleton className="w-full"/>
            <Skeleton width={80} />
          </div>
        </div>
        <div className="bg-bgc h-56 shadow-raised rounded-xl flex flex-col items-center justify-start transition duration-300 hover:opacity-80">
          <div className="w-full aspect-square items-center justify-center p-8">
            <Skeleton className="w-full aspect-square" borderRadius={100} />
          </div>
          <div className="w-full h-full flex-col items-start justify-start px-2">
            <Skeleton className="w-full"/>
            <Skeleton width={80} />
          </div>
        </div>
        <div className="bg-bgc h-56 shadow-raised rounded-xl flex flex-col items-center justify-start transition duration-300 hover:opacity-80">
          <div className="w-full aspect-square items-center justify-center p-8">
            <Skeleton className="w-full aspect-square" borderRadius={100} />
          </div>
          <div className="w-full h-full flex-col items-start justify-start px-2">
            <Skeleton className="w-full"/>
            <Skeleton width={80} />
          </div>
        </div>
        <div className="bg-bgc h-56 shadow-raised rounded-xl flex flex-col items-center justify-start transition duration-300 hover:opacity-80">
          <div className="w-full aspect-square items-center justify-center p-8">
            <Skeleton className="w-full aspect-square" borderRadius={100} />
          </div>
          <div className="w-full h-full flex-col items-start justify-start px-2">
            <Skeleton className="w-full"/>
            <Skeleton width={80} />
          </div>
        </div>
        <div className="bg-bgc h-56 shadow-raised rounded-xl flex flex-col items-center justify-start transition duration-300 hover:opacity-80">
          <div className="w-full aspect-square items-center justify-center p-8">
            <Skeleton className="w-full aspect-square" borderRadius={100} />
          </div>
          <div className="w-full h-full flex-col items-start justify-start px-2">
            <Skeleton className="w-full"/>
            <Skeleton width={80} />
          </div>
        </div>
        <div className="bg-bgc h-56 shadow-raised rounded-xl flex flex-col items-center justify-start transition duration-300 hover:opacity-80">
          <div className="w-full aspect-square items-center justify-center p-8">
            <Skeleton className="w-full aspect-square" borderRadius={100} />
          </div>
          <div className="w-full h-full flex-col items-start justify-start px-2">
            <Skeleton className="w-full"/>
            <Skeleton width={80} />
          </div>
        </div>
      </div>

    </section>
  )
}

export default ItemsSkeleton