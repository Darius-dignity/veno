import Skeleton from "react-loading-skeleton"
import { IconPlus, IconToolsKitchen3, IconEye, IconCheck,IconLayersSubtract, IconChevronLeft } from "@tabler/icons-react"

const DashboardSkeleton = () => {
    return (
            <section className="w-full h-full flex flex-col items-center p-2">

              <div className="w-full h-16 flex flex-row items-center justify-center gap-2 p-1">
                <div className="h-full w-1/2 flex flex-col justify-center items-start gap-y-2">
                    <h2 className="text-xl font-semibold text-th"><Skeleton width={80} height={30} borderRadius={10} /></h2>
                    <p className="text-xs text-td"><Skeleton width={180} height={12} borderRadius={4} /></p>
                </div>
                <div className="h-full w-1/2 flex flex-col justify-center items-end">
                    <Skeleton width={120} height={40} borderRadius={10} />
                </div>
            </div>

            <div className="grid grid-cols-2 grid-rows-2 w-full gap-4 p-1">
                            <div className="shadow-raised rounded-2xl bg-bgc p-6 gap-2 flex flex-row">
                                <div className="h-full w-1/3">
                                  <Skeleton className="h-full w-full flex items-center justify-center" borderRadius={10} />
                                </div>
                                <div className="h-full w-2/3">
                                  <Skeleton className="w-full h-3 flex items-center justify-center" />
                                  <Skeleton className="h-3 flex items-center justify-center" width={80} />
                                </div>
                            </div>
                            <div className="shadow-raised rounded-2xl bg-bgc flex flex-row p-6 gap-2">
                                <div className="h-full w-1/3">
                                  <Skeleton className="h-full w-full flex items-center justify-center" borderRadius={10} />
                                </div>
                                <div className="h-full w-2/3">
                                  <Skeleton className="w-full h-3 flex items-center justify-center" />
                                  <Skeleton className="h-3 flex items-center justify-center" width={80} />
                                </div>
                            </div>
                            <div className="shadow-raised rounded-2xl bg-bgc flex flex-row p-6 gap-2">
                                <div className="h-full w-1/3">
                                  <Skeleton className="h-full w-full flex items-center justify-center" borderRadius={10} />
                                </div>
                                <div className="h-full w-2/3">
                                  <Skeleton className="w-full h-3 flex items-center justify-center" />
                                  <Skeleton className="h-3 flex items-center justify-center" width={80} />
                                </div>
                            </div>
                            <div className="shadow-raised rounded-2xl bg-bgc flex flex-row p-6 gap-2 justify-center items-center">
                                <div className="h-full w-1/3">
                                  <Skeleton className="h-full w-full flex items-center justify-center" borderRadius={10} />
                                </div>
                                <div className="h-full w-2/3">
                                  <Skeleton className="w-full h-3 flex items-center justify-center" />
                                  <Skeleton className="h-3 flex items-center justify-center" width={80} />
                                </div>
                            </div>
                        </div>

                <div className="w-full h-52 flex flex-col p-2 shadow-raised mt-3 bg-bgc rounded-2xl">
                    <div className="h-12 flex flex-row justify-between items-center px-3">
                        <Skeleton width={150} height={20} />
                        <div className="flex flex-row p-1 text-amber-400 justify-center items-center hover:underline hover:opacity-80">
                            <Skeleton width={50} />
                        </div>
                    </div>
                    <hr className="text-tm opacity-50" />
                    <div className="h-12 w-full flex flex-row justify-center items-center p-2">
                                        <div className="h-full w-1/3 flex flex-row gap-x-1">
                                            <div className="h-full w-4/12">
                                                <Skeleton className="h-full flex items-center justify-center aspect-square" />
                                            </div>
                                            <div className="h-full w-8/12 flex items-center justify-start">
                                                <Skeleton className="" />
                                            </div>
                                        </div>
                                        <div className="h-full w-1/3 flex items-center justify-center">
                                            <Skeleton width={150} height={15} />
                                        </div>
                                        <div className="h-full w-1/3 flex items-center justify-center">
                                            <Skeleton width={80} height={18} borderRadius={10} />
                                        </div>
                                        
                                    </div>
                    <div className="h-12 w-full flex flex-row justify-center items-center p-2">
                                        <div className="h-full w-1/3 flex flex-row gap-x-1">
                                            <div className="h-full w-4/12">
                                                <Skeleton className="h-full flex items-center justify-center aspect-square" />
                                            </div>
                                            <div className="h-full w-8/12 flex items-center justify-start">
                                                <Skeleton className="" />
                                            </div>
                                        </div>
                                        <div className="h-full w-1/3 flex items-center justify-center">
                                            <Skeleton width={150} height={15} />
                                        </div>
                                        <div className="h-full w-1/3 flex items-center justify-center">
                                            <Skeleton width={80} height={18} borderRadius={10} />
                                        </div>
                                        
                                    </div>
                                    <div className="h-12 w-full flex flex-row justify-center items-center p-2">
                                        <div className="h-full w-1/3 flex flex-row gap-x-1">
                                            <div className="h-full w-4/12">
                                                <Skeleton className="h-full flex items-center justify-center aspect-square" />
                                            </div>
                                            <div className="h-full w-8/12 flex items-center justify-start">
                                                <Skeleton className="" />
                                            </div>
                                        </div>
                                        <div className="h-full w-1/3 flex items-center justify-center">
                                            <Skeleton width={150} height={15} />
                                        </div>
                                        <div className="h-full w-1/3 flex items-center justify-center">
                                            <Skeleton width={80} height={18} borderRadius={10} />
                                        </div>
                                        
                                    </div>
                </div>
            </section>
        )
}

export default DashboardSkeleton