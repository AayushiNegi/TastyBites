import { useQuery } from '@tanstack/react-query'
import {
  getCategories,
  getMealsByCategory,
  getMealById,
  searchMeals,
  getRandomMeal,
} from '../api/meals'

// Query keys in one place — avoids typos and makes cache invalidation easy.
export const mealKeys = {
  categories: ['categories'],
  byCategory: (category) => ['meals', 'category', category],
  detail: (id) => ['meals', 'detail', id],
  search: (query) => ['meals', 'search', query],
  random: ['meals', 'random'],
}

export function useCategories() {
  return useQuery({
    queryKey: mealKeys.categories,
    queryFn: getCategories,
    staleTime: 1000 * 60 * 30, // categories rarely change — cache 30 min
  })
}

export function useMealsByCategory(category) {
  return useQuery({
    queryKey: mealKeys.byCategory(category),
    queryFn: () => getMealsByCategory(category),
    enabled: Boolean(category),
  })
}

export function useMeal(id) {
  return useQuery({
    queryKey: mealKeys.detail(id),
    queryFn: () => getMealById(id),
    enabled: Boolean(id),
  })
}

export function useMealSearch(query) {
  return useQuery({
    queryKey: mealKeys.search(query),
    queryFn: () => searchMeals(query),
    enabled: query.trim().length > 0, // don't search on empty input
  })
}

export function useRandomMeal() {
  return useQuery({
    queryKey: mealKeys.random,
    queryFn: getRandomMeal,
    staleTime: 0, // always fetch a fresh random meal
  })
}
