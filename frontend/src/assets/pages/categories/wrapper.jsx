import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import CategoriesError from "./error.jsx"
import CategoriesSkeleton from "./skeletone.jsx"
import CategoriesPage from "./page.jsx"

const Categories = () => {
  return (
    <ErrorBoundary FallbackComponent={CategoriesError}>
        <Suspense fallback={<CategoriesSkeleton />}>
            <CategoriesPage />
        </Suspense>
    </ErrorBoundary>
  )
}

export default Categories