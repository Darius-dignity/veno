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
import Login from "./pages/login/page.jsx"
import useSWR from "swr"
import authFetcher from "./utils/auth.js"

const AdminRoute = ({ children }) => {
  const { data } = useSWR("/api/auth/me", authFetcher)
  if (!data?.authenticated) return <Navigate to="/login" replace />
  return children
}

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
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<AdminRoute><Dashboard /></AdminRoute>} />
              <Route path="/dashboard/categories" element={<AdminRoute><Categories /></AdminRoute>} />
              <Route path="/dashboard/categories/:categoryId" element={<AdminRoute><Category /></AdminRoute>} />
              <Route path="/dashboard/items/edit/:itemId" element={<AdminRoute><Item /></AdminRoute>} />
              <Route path="/dashboard/items/:categoryId" element={<AdminRoute><Items /></AdminRoute>} />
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
