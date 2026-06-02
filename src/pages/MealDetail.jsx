import { Link, useParams } from 'react-router-dom'
import { useMeal } from '../hooks/useMeals'
import { extractIngredients } from '../api/meals'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'

// Turn TheMealDB's YouTube URL into an embeddable one.
function toEmbedUrl(youtubeUrl) {
  if (!youtubeUrl) return null
  const id = youtubeUrl.split('v=')[1]?.split('&')[0]
  return id ? `https://www.youtube.com/embed/${id}` : null
}

export default function MealDetail() {
  const { id } = useParams()
  const { data: meal, isPending, isError, error, refetch } = useMeal(id)

  if (isPending) return <Loader label="Loading recipe…" />
  if (isError) return <ErrorMessage error={error} onRetry={refetch} />
  if (!meal) return <p className="py-16 text-center text-slate-500">Recipe not found.</p>

  const ingredients = extractIngredients(meal)
  const steps = meal.strInstructions
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean)
  const embed = toEmbedUrl(meal.strYoutube)

  return (
    <article className="space-y-8">
      <Link to="/categories" className="text-sm font-medium text-amber-600 hover:underline">
        ← Back to categories
      </Link>

      {/* Header */}
      <header className="grid gap-6 md:grid-cols-2">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full rounded-2xl object-cover shadow-sm"
        />
        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap gap-2">
            <Link
              to={`/category/${meal.strCategory}`}
              className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-600 hover:bg-amber-100 dark:bg-amber-950 dark:text-amber-300"
            >
              {meal.strCategory}
            </Link>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              {meal.strArea} cuisine
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold">{meal.strMeal}</h1>
          {meal.strTags && (
            <div className="mt-3 flex flex-wrap gap-2">
              {meal.strTags.split(',').map((tag) => (
                <span key={tag} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500 dark:bg-slate-800">
                  #{tag.trim()}
                </span>
              ))}
            </div>
          )}
          {meal.strSource && (
            <a
              href={meal.strSource}
              target="_blank"
              rel="noreferrer"
              className="mt-4 w-fit text-sm font-medium text-amber-600 hover:underline"
            >
              Original source ↗
            </a>
          )}
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Ingredients */}
        <section className="lg:col-span-1">
          <h2 className="mb-3 text-lg font-semibold">Ingredients</h2>
          <ul className="space-y-2">
            {ingredients.map((item, i) => (
              <li
                key={i}
                className="flex justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <span>{item.ingredient}</span>
                <span className="text-slate-500">{item.measure}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Instructions */}
        <section className="lg:col-span-2">
          <h2 className="mb-3 text-lg font-semibold">Instructions</h2>
          <ol className="space-y-3">
            {steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-slate-700 dark:text-slate-300">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-600 text-xs font-bold text-white">
                  {i + 1}
                </span>
                <p className="leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* Video */}
      {embed && (
        <section>
          <h2 className="mb-3 text-lg font-semibold">Watch how it's made</h2>
          <div className="aspect-video overflow-hidden rounded-2xl">
            <iframe
              src={embed}
              title={meal.strMeal}
              allowFullScreen
              className="h-full w-full"
            />
          </div>
        </section>
      )}
    </article>
  )
}
