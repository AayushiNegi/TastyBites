import client from './client'

// Service functions for TheMealDB API (https://www.themealdb.com/api.php).
// Each returns plain data so hooks/components stay clean.

// All meal categories (with thumbnails + descriptions).
export async function getCategories() {
  const { data } = await client.get('/categories.php')
  return data.categories ?? []
}

// Meals belonging to a category. Returns a light list: { idMeal, strMeal, strMealThumb }.
export async function getMealsByCategory(category) {
  const { data } = await client.get('/filter.php', { params: { c: category } })
  return data.meals ?? []
}

// Full details for a single meal by id (ingredients, instructions, video…).
export async function getMealById(id) {
  const { data } = await client.get('/lookup.php', { params: { i: id } })
  return data.meals?.[0] ?? null
}

// Search meals by name. The API returns `null` when nothing matches.
export async function searchMeals(query) {
  const { data } = await client.get('/search.php', { params: { s: query } })
  return data.meals ?? []
}

// A single random meal — used for the "Surprise me" feature.
export async function getRandomMeal() {
  const { data } = await client.get('/random.php')
  return data.meals?.[0] ?? null
}

// TheMealDB stores ingredients as strIngredient1..20 / strMeasure1..20.
// This helper flattens them into a clean [{ ingredient, measure }] array.
export function extractIngredients(meal) {
  if (!meal) return []
  const list = []
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]
    const measure = meal[`strMeasure${i}`]
    if (ingredient && ingredient.trim()) {
      list.push({ ingredient: ingredient.trim(), measure: measure?.trim() ?? '' })
    }
  }
  return list
}
