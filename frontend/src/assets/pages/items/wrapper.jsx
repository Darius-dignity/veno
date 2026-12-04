import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import ItemsError from "./error.jsx"
import ItemsSkeleton from "./skeletone.jsx"
import ItemsPage from "./page.jsx"

const Items = () => {
  return (
    <ErrorBoundary FallbackComponent={ItemsError}>
        <Suspense fallback={<ItemsSkeleton />}>
            <ItemsPage />
        </Suspense>
    </ErrorBoundary>
  )
}

export default Items