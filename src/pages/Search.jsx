import { useState } from 'react'
import { useMealSearch } from '../hooks/useMeals'
import { useDebounce } from '../hooks/useDebounce'
import MealCard from '../components/MealCard'
import SearchBar from '../components/SearchBar'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

export default function Search() {
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query)

  // The query only runs once there's a (debounced) search term — see the
  // `enabled` option inside useMealSearch.
  const { data: meals, isPending, isFetching, isError, error, refetch } =
    useMealSearch(debounced)

  const hasSearched = debounced.trim().length > 0

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Search recipes</h1>
        <p className="text-sm text-slate-500">Type a dish name — e.g. “chicken”, “pasta”, “cake”.</p>
      </div>

      <SearchBar value={query} onChange={setQuery} placeholder="Search for a meal…" />

      {!hasSearched ? (
        <p className="py-16 text-center text-slate-500">Start typing to find recipes.</p>
      ) : isPending || isFetching ? (
        <Loader label="Searching…" />
      ) : isError ? (
        <ErrorMessage error={error} onRetry={refetch} />
      ) : meals.length === 0 ? (
        <p className="py-16 text-center text-slate-500">No recipes found for “{debounced}”.</p>
      ) : (
        <>
          <p className="text-sm text-slate-500">{meals.length} result(s) for “{debounced}”</p>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {meals.map((meal) => (
              <MealCard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
