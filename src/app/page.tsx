import { auth, signIn } from "@/auth"
import { prisma } from "@/lib/prisma"
import { registerUser } from "./actions"
import Dashboard from "./components/Dashboard"

export default async function Home() {
  const session = await auth()

  // === MÀN HÌNH CHƯA ĐĂNG NHẬP (LOGIN / REGISTER) ===
  if (!session?.user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl w-full max-w-md border border-pink-200/50">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-2">
              Todo List
            </h1>
            <p className="text-gray-500">Quản lý công việc của bạn một cách dễ dàng</p>
          </div>

          {/* Form Đăng nhập */}
          <div className="mb-8">
            <h2 className="font-semibold mb-4 text-gray-700 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-pink-400 to-purple-400 rounded-full"></span>
              Đăng nhập
            </h2>
            <form
              action={async (formData) => {
                "use server"
                await signIn("credentials", formData)
              }}
              className="flex flex-col gap-3"
            >
              <input
                name="email"
                type="email"
                placeholder="Email"
                required
                className="p-3 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent bg-white/50 text-gray-800 placeholder-gray-400"
              />
              <input
                name="password"
                type="password"
                placeholder="Mật khẩu"
                required
                className="p-3 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent bg-white/50 text-gray-800 placeholder-gray-400"
              />
              <button className="bg-gradient-to-r from-pink-400 to-purple-400 text-white py-3 rounded-xl font-semibold hover:from-pink-500 hover:to-purple-500 transition-all duration-200 shadow-lg hover:shadow-xl">
                Đăng nhập
              </button>
            </form>
          </div>

          {/* Nút Google */}
          <div className="mb-8">
            <div className="relative flex py-2 items-center">
              <div className="flex-grow border-t border-pink-200"></div>
              <span className="flex-shrink mx-4 text-gray-400 text-sm">Hoặc</span>
              <div className="flex-grow border-t border-pink-200"></div>
            </div>
            <form action={async () => { "use server"; await signIn("google") }}>
              <button className="w-full border border-pink-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-pink-50 transition-all duration-200 flex items-center justify-center gap-2 bg-white/50">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                <span>Tiếp tục với Google</span>
              </button>
            </form>
          </div>

          {/* Form Đăng ký */}
          <div>
            <h2 className="font-semibold mb-4 text-gray-700 flex items-center gap-2">
              <span className="w-1 h-6 bg-gradient-to-b from-green-400 to-blue-400 rounded-full"></span>
              Chưa có tài khoản? Đăng ký ngay
            </h2>
            <form action={registerUser} className="flex flex-col gap-3">
              <input
                name="name"
                type="text"
                placeholder="Tên hiển thị"
                required
                className="p-3 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent bg-white/50 text-gray-800 placeholder-gray-400"
              />
              <input
                name="email"
                type="email"
                placeholder="Email đăng ký"
                required
                className="p-3 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent bg-white/50 text-gray-800 placeholder-gray-400"
              />
              <input
                name="password"
                type="password"
                placeholder="Mật khẩu mới"
                required
                className="p-3 border border-pink-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-transparent bg-white/50 text-gray-800 placeholder-gray-400"
              />
              <button className="bg-gradient-to-r from-green-400 to-blue-400 text-white py-3 rounded-xl font-semibold hover:from-green-500 hover:to-blue-500 transition-all duration-200 shadow-lg hover:shadow-xl">
                Đăng ký tài khoản
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  // === MÀN HÌNH ĐÃ ĐĂNG NHẬP (DASHBOARD) ===
  const todos = await prisma.todo.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" }
  })

  return <Dashboard todos={todos} user={session.user} />
}
