import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

// Shared shell rendered around every route via React Router's <Outlet />.
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500 dark:border-slate-800">
        TastyBites · Recipes from TheMealDB · Built with React 19, React Router 7, TanStack Query 5 &amp; Tailwind 4
      </footer>
    </div>
  )
}
