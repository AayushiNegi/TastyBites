import { Link } from 'react-router-dom'
import { useRandomMeal } from '../hooks/useMeals'
import Loader from '../components/Loader'

export default function Home() {
  // "Surprise me" — fetch a random meal. refetch lets the user re-roll.
  const { data: meal, isFetching, refetch } = useRandomMeal()

  return (
    <div className="space-y-12">
      <section className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Find your next favourite meal 🍲
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-amber-50">
          Browse recipes by category, search thousands of dishes, and get full
          ingredients & cooking instructions — powered by a live food API.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/categories" className="rounded-lg bg-white px-5 py-2.5 font-medium text-amber-600 hover:bg-amber-50">
            Browse Categories
          </Link>
          <Link to="/search" className="rounded-lg border border-white/40 px-5 py-2.5 font-medium hover:bg-white/10">
            Search Recipes
          </Link>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Surprise me 🎲</h2>
          <button
            onClick={() => refetch()}
            disabled={isFetching}
            className="rounded-lg bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 disabled:opacity-50"
          >
            {isFetching ? 'Picking…' : 'Pick another'}
          </button>
        </div>

        {isFetching && !meal ? (
          <Loader label="Finding a tasty meal…" />
        ) : meal ? (
          <Link
            to={`/meal/${meal.idMeal}`}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 sm:flex-row"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="h-64 w-full object-cover sm:h-auto sm:w-72"
            />
            <div className="flex flex-col justify-center p-6">
              <span className="mb-2 inline-flex w-fit rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600 dark:bg-amber-950 dark:text-amber-300">
                {meal.strCategory} · {meal.strArea}
              </span>
              <h3 className="text-2xl font-bold">{meal.strMeal}</h3>
              <p className="mt-2 line-clamp-3 text-sm text-slate-500 dark:text-slate-400">
                {meal.strInstructions}
              </p>
              <span className="mt-4 text-sm font-medium text-amber-600">View full recipe →</span>
            </div>
          </Link>
        ) : null}
      </section>
    </div>
  )
}
