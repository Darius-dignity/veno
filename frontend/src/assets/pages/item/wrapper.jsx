import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import ItemError from "./error.jsx"
import ItemSkeleton from "./skeletone.jsx"
import ItemPage from "./page.jsx"

const Item = () => {
  return (
    <ErrorBoundary FallbackComponent={ItemError}>
        <Suspense fallback={<ItemSkeleton />}>
            <ItemPage />
        </Suspense>
    </ErrorBoundary>
  )
}

export default Item