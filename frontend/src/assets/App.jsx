import { BrowserRouter ,Routes, Route } from "react-router-dom"
import { SWRConfig } from "swr"
import fetcher from "./utils/fetcher.js"
import { SkeletonTheme } from "react-loading-skeleton"

import { Toaster } from "sonner"
import Header from "./layouts/header/wrapper.jsx"
import Dashboard from "./pages/dashboard/wrapper.jsx"
import Categories from "./pages/categories/wrapper.jsx"
import Category from "./pages/category/wrapper.jsx"

const App = () => {
  return (
    <SWRConfig value={{ fetcher, suspense: true, revalidateOnFocus: false }}>
      <SkeletonTheme baseColor="var(--skeleton-base)" highlightColor="var(--skeleton-highlight)">
        <BrowserRouter>
        <Toaster position="top-center" richColors="true" closeButton duration={3000} dir="rtl" visibleToasts={1} />
          <Header />
          <main className="mt-14 p-2 bg-frc">
            <Routes>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/categories" element={<Categories />} />
              <Route path="/dashboard/categories/:categoryId" element={<Category />} />
            </Routes>
          </main>
        </BrowserRouter>
      </SkeletonTheme>
    </SWRConfig>
  )
}

export default App