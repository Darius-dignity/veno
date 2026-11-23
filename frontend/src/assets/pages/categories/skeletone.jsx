import Skeleton from "react-loading-skeleton"

const CategoriesSkeleton = () => {
  return (
    <div className="w-full h-80">
      <Skeleton height={160} borderRadius={4} />   {/* picture */}
      <Skeleton width="70%" />                      {/* name */}
      <Skeleton count={2} />                        {/* description */}
      <Skeleton width={80} />
    </div>
  )
}

export default CategoriesSkeleton