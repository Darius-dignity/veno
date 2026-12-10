import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import MenuError from "./error.jsx"
import MenuSkeleton from "./skeletone.jsx"
import MenuPage from "./page.jsx"

const Menu = () => {
  return (
    <ErrorBoundary FallbackComponent={MenuError}>
        <Suspense fallback={<MenuSkeleton />}>
            <MenuPage />
        </Suspense>
    </ErrorBoundary>
  )
}

export default Menu