
import { DEFAULT_LIMITS } from '@/constants'

const API_BASE_URL = 'https://dummyjson.com'

export interface ApiError {
  message: string
  status?: number
}

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}))
      throw new Error(
        errorData.message || `Error fetching data: ${response.statusText}`
      )
    }

    return await response.json()
  } catch (error) {
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Unknown error occurred while connecting to server')
  }
}


export const api = {

  login: async (username: string, password: string) => {
    return fetchApi<{ token: string; id: number; username: string }>(
      '/auth/login',
      {
        method: 'POST',
        body: JSON.stringify({ username, password }),
      }
    )
  },


  getUsers: async (limit: number = DEFAULT_LIMITS.USERS) => {
    return fetchApi<{ users: User[]; total: number }>(
      `/users?limit=${limit}`
    )
  },


  getProducts: async (limit: number = DEFAULT_LIMITS.PRODUCTS) => {
    return fetchApi<{ products: Product[]; total: number }>(
      `/products?limit=${limit}`
    )
  },

  getDashboardStats: async () => {
    const [usersRes, productsRes] = await Promise.all([
      fetchApi<{ users: User[]; total: number }>('/users?limit=5'),
      fetchApi<{ products: Product[]; total: number }>('/products?limit=5'),
    ])
    return { users: usersRes, products: productsRes }
  },
}


export interface User {
  id: number
  firstName: string
  lastName: string
  email: string
  age: number
  gender: string
  image?: string
}

export interface Product {
  id: number
  title: string
  price: number
  category: string
  thumbnail?: string
  rating?: number
  stock?: number
  discountPercentage?: number
}
