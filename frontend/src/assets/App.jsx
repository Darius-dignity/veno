import { BrowserRouter ,Routes, Route, Navigate } from "react-router-dom"
import { SWRConfig } from "swr"
import fetcher from "./utils/fetcher.js"
import { SkeletonTheme } from "react-loading-skeleton"

import { Toaster } from "sonner"
import Header from "./layouts/header/wrapper.jsx"
import Dashboard from "./pages/dashboard/wrapper.jsx"
import Categories from "./pages/categories/wrapper.jsx"
import Category from "./pages/category/wrapper.jsx"
import Items from "./pages/items/wrapper.jsx"
import Item from "./pages/item/wrapper.jsx"
import NotFound from "./pages/notFound/page.jsx"
import Menu from "./pages/menu/wrapper.jsx"

const App = () => {
  return (
    <SWRConfig value={{ fetcher, suspense: true, revalidateOnFocus: true }}>
      <SkeletonTheme baseColor="var(--skeleton-base)" highlightColor="var(--skeleton-highlight)">
        <BrowserRouter>
          <Toaster position="top-center" richColors="true" closeButton duration={3000} dir="rtl" visibleToasts={1} />
          <Header />
          <main className="mt-14 p-2 bg-frc">
            <Routes>
              <Route path="/" index element={<Menu />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/categories" element={<Categories />} />
              <Route path="/dashboard/categories/:categoryId" element={<Category />} />
              <Route path="/dashboard/items/edit/:itemId" element={<Item />} />
              <Route path="/dashboard/items/:categoryId" element={<Items />} />
              <Route path="/notFound" element={<NotFound />} />
              <Route path="/*" element={<Navigate to="/notFound" />} />
            </Routes>
          </main>
        </BrowserRouter>
      </SkeletonTheme>
    </SWRConfig>
  )
}

export default App