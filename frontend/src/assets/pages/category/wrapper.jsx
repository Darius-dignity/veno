import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import CategoryError from "./error.jsx"
import CategorySkeleton from "./skeletone.jsx"
import CategoryPage from "./page.jsx"

const Category = () => {
  return (
    <ErrorBoundary FallbackComponent={CategoryError}>
        <Suspense fallback={<CategorySkeleton />}>
            <CategoryPage />
        </Suspense>
    </ErrorBoundary>
  )
}

export default Category