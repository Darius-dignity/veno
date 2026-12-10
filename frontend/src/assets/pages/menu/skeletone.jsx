import Skeleton from "react-loading-skeleton"

const MenuSkeleton = () => {

  const categories = []
  for(let i = 0; i < 5; i++) {
    categories.push(i)
  }

  return (
    <>
      <section className="w-full h-full flex flex-row items-center justify-center gap-y-3">
        <div className="h-28 flex flex-row justify-center items-start py-1 px-2 gap-x-4">
          {
            categories.map(() => (
              <div  className="bg-bgc h-full w-18 shrink-0 shadow-raised rounded-3xl flex flex-col justify-center items-center p-2 gap-y-1">
                <div className="w-full h-1/2 p-1">
                  <Skeleton className="w-full h-full" />
                </div>
                <div className="w-full h-1/2 p-1">
                  <Skeleton className="w-full" />
                </div>
              </div>
            ))
          }
        </div>
      </section>

      <section className="w-full h-full flex flex-col items-center justify-center p-1 gap-y-1">

        <div className="w-full h-8 flex flex-row items-center justify-start px-2 py-1">
          <div className="w-1/2 h-full px-1">
            <Skeleton width={100} height={25} />
          </div>
          <div className="w-1/2 h-full flex flex-row items-center justify-end px-2 gap-x-2">
            <Skeleton width={80} height={18} />
          </div>
        </div>

        <div className="w-full h-fit flex flex-col items-center justify-center p-1 gap-2">
          <div className="w-full h-88 px-6 flex flex-col items-center justify-start py-2 rounded-xl shadow-raised-sm bg-bgc">
            <div className="w-full h-3/5 rounded-lg">
              <Skeleton className="w-full h-full" />
            </div>
            <div className="w-full h-1/5 py-3">
              <Skeleton width={120} />
              <Skeleton width={300} />
            </div>
            <div className="w-full h-1/5 flex flex-row items-center justify-start">
              <div className="w-3/12 h-4/5">
                <Skeleton className="w-full h-full flex flex-col justify-center items-center" borderRadius={10} />
              </div>
              <div className="h-full w-9/12 flex flex-row items-center justify-end px-3 gap-x-1">
                <Skeleton width={100} />
              </div>
            </div>
          </div> 
        </div>
      </section>
    </>
  )
}

export default MenuSkeleton