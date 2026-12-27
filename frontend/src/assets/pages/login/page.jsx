import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import axios from "axios"
import { toast } from "sonner"

const LoginPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async (event) => {
    event.preventDefault()
    setLoading(true)
    setErrorMessage("")
    try {
      await axios.post("/api/auth/login", { username, password })
      const session = await axios.get("/api/auth/me")
      if (!session.data.authenticated) throw new Error("SESSION_NOT_SAVED")
      navigate(location.state?.from || "/dashboard", { replace: true })
    } catch (error) {
      const message = error.message === "SESSION_NOT_SAVED"
        ? "ورود انجام شد اما session ذخیره نشد؛ HTTPS و cookie را بررسی کنید"
        : error.response?.data?.error === "Invalid credentials"
          ? "نام کاربری یا رمز عبور صحیح نیست"
          : "ورود به پنل انجام نشد"
      setErrorMessage(message)
      toast.error(message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="w-full h-full min-h-[calc(100vh-3.5rem)] flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm bg-bgc rounded-2xl shadow-raised p-6 flex flex-col gap-4">
        <h2 className="text-xl font-semibold text-pr text-center">ورود به پنل مدیریت</h2>
        <input required value={username} onChange={(event) => setUsername(event.target.value)} placeholder="نام کاربری" className="bg-frc h-10 rounded-lg px-3 text-th outline-none" autoComplete="username" />
        <input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="رمز عبور" className="bg-frc h-10 rounded-lg px-3 text-th outline-none" autoComplete="current-password" />
        {errorMessage && <p className="text-red-500 text-sm text-center">{errorMessage}</p>}
        <button disabled={loading} className="bg-pr text-white rounded-lg h-10 disabled:opacity-50">{loading ? "در حال ورود..." : "ورود"}</button>
      </form>
    </section>
  )
}

export default LoginPage
