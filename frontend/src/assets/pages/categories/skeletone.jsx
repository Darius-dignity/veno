import Skeleton from "react-loading-skeleton"
import { IconEye, IconCheck } from "@tabler/icons-react"

const CategoriesSkeleton = () => {
  return (
     <section className="w-full h-[88vh] flex flex-col p-1">

        <div className="w-full h-20 flex flex-row items-center justify-center p-1 gap-1">
           <div className="w-1/2 h-full flex flex-col items-start justify-center">
                <Skeleton width={100} height={25} />
                <Skeleton width={250} height={15} />
            </div>
            <div className="w-1/2 h-full flex items-center justify-end p-1">
                <Skeleton width={150} height={35} borderRadius={12} />
            </div>
          </div>


          <div className="w-full h-14 flex flex-row items-center justify-center gap-x-2 p-2 mt-4">
              <Skeleton width={150} height={40} borderRadius={10} />
              <Skeleton width={150} height={40} borderRadius={10} />
              <Skeleton width={150} height={40} borderRadius={10} />
          </div>

          <div className="w-full h-full flex flex-col min-w-96 bg-bgc shadow-bar rounded-xl">
              <div className="w-full h-14 flex flex-row p-2 gap-1">
                  <div className="w-1/4 h-full flex items-center justify-center">
                      <Skeleton width={70} />
                  </div>
                  <div className="w-1/3 h-full flex items-center justify-center">
                      <Skeleton width={70} />
                  </div>
                  <div className="w-1/5 h-full flex items-center justify-center">
                      <Skeleton width={70} />
                  </div>
                  <div className="w-1/5 h-full flex items-center justify-center">
                      <Skeleton width={70} />
                  </div>
              </div>
              <div className="h-full w-full flex flex-row  items-center justify-start px-6 py-2 gap-x-4">
                  <Skeleton width={45} height={45} borderRadius={50} />
                  <div className="">
                      <Skeleton width={400} />
                      <Skeleton width={250} />
                  </div>
              </div>
              <div className="h-full w-full flex flex-row  items-center justify-start px-6 py-2 gap-x-4">
                  <Skeleton width={45} height={45} borderRadius={50} />
                  <div className="">
                      <Skeleton width={400} />
                      <Skeleton width={250} />
                  </div>
              </div>
              <div className="h-full w-full flex flex-row  items-center justify-start px-6 py-2 gap-x-4">
                  <Skeleton width={45} height={45} borderRadius={50} />
                  <div className="">
                      <Skeleton width={400} />
                      <Skeleton width={250} />
                  </div>
              </div>
              <div className="h-full w-full flex flex-row  items-center justify-start px-6 py-2 gap-x-4">
                  <Skeleton width={45} height={45} borderRadius={50} />
                  <div className="">
                      <Skeleton width={400} />
                      <Skeleton width={250} />
                  </div>
              </div>
          </div>
     </section>
  )
}

export default CategoriesSkeleton