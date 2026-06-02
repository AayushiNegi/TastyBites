import { useCategories } from '../hooks/useMeals'
import CategoryCard from '../components/CategoryCard'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

export default function Categories() {
  const { data: categories, isPending, isError, error, refetch } = useCategories()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Categories</h1>
        <p className="text-sm text-slate-500">Pick a category to explore its dishes.</p>
      </div>

      {isPending ? (
        <Loader label="Loading categories…" />
      ) : isError ? (
        <ErrorMessage error={error} onRetry={refetch} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <CategoryCard key={cat.idCategory} category={cat} />
          ))}
        </div>
      )}
    </div>
  )
}
