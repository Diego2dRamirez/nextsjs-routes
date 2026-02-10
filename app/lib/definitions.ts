export type Params = {
  params: {
    id: string
    commentId?: string
  }
}

// Data Types
export interface Product {
  id: number
  nombre: string
  precio: number
  caracteristicas: string[]
  puntuacion: number
  comentarios: Comments[]
}

export interface Comments {
  id: string | number
  usuario: string
  fecha: string
  texto: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
  phone: string
  website: string
}


// Components types
export interface ProductProps {
  product: Product
}

export interface UserProps {
  user: User
}
