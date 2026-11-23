import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"

import HeaderError from "./error.jsx"
import HeaderSkeleton from "./skeleton.jsx"
import HeaderComponent from "./component.jsx"

const Header = () => {
  return (
    <ErrorBoundary FallbackComponent={HeaderError}>
        <Suspense fallback={<HeaderSkeleton />}>
            <HeaderComponent />
        </Suspense>
    </ErrorBoundary>
  )
}

export default Header