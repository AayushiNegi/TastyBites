import { Link } from 'react-router-dom'

// A meal can come from the category list ({ idMeal, strMeal, strMealThumb })
// or from search (full object) — both share these three fields.
export default function MealCard({ meal }) {
  return (
    <Link
      to={`/meal/${meal.idMeal}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 font-semibold text-slate-900 group-hover:text-amber-600 dark:text-slate-100">
          {meal.strMeal}
        </h3>
        {meal.strArea && (
          <span className="mt-1 text-xs text-slate-500">{meal.strArea} cuisine</span>
        )}
        <span className="mt-auto pt-3 text-sm font-medium text-amber-600">
          View recipe →
        </span>
      </div>
    </Link>
  )
}
