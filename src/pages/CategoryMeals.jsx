import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useMealsByCategory } from '../hooks/useMeals'
import { useDebounce } from '../hooks/useDebounce'
import MealCard from '../components/MealCard'
import SearchBar from '../components/SearchBar'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

const PER_PAGE = 12

export default function CategoryMeals() {
  const { name } = useParams()
  const { data: meals, isPending, isError, error, refetch } = useMealsByCategory(name)

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const debounced = useDebounce(search)

  // Filter by name, then paginate the result on the client.
  const filtered = useMemo(() => {
    const list = meals ?? []
    const q = debounced.toLowerCase().trim()
    return q ? list.filter((m) => m.strMeal.toLowerCase().includes(q)) : list
  }, [meals, debounced])

  const totalPages = Math.ceil(filtered.length / PER_PAGE) || 1
  const current = page > totalPages ? 1 : page
  const pageItems = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE)

  return (
    <div className="space-y-6">
      <Link to="/categories" className="text-sm font-medium text-amber-600 hover:underline">
        ← All categories
      </Link>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold capitalize">{name}</h1>
          {!isPending && !isError && (
            <p className="text-sm text-slate-500">{filtered.length} recipes</p>
          )}
        </div>
        <SearchBar value={search} onChange={setSearch} placeholder={`Filter ${name}…`} />
      </div>

      {isPending ? (
        <Loader label="Loading recipes…" />
      ) : isError ? (
        <ErrorMessage error={error} onRetry={refetch} />
      ) : pageItems.length === 0 ? (
        <p className="py-16 text-center text-slate-500">No recipes match “{debounced}”.</p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {pageItems.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
          {totalPages > 1 && (
            <Pagination page={current} totalPages={totalPages} onChange={setPage} />
          )}
        </>
      )}
    </div>
  )
}
