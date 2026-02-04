import productsData from '../../data/products.json'
import { Product, Comments } from './definitions';

export async function getAllProducts(): Promise<Product[]> {
  return productsData;
}

export async function getProduct(id: string): Promise<Product> {
  const foundProduct = productsData.find(p => p.id.toString() === id)

  if (!foundProduct) {
    throw new Error(`Product with id ${id} not found`)
  }

  return foundProduct;
}

export async function getComments(id: string): Promise<Comments[]> {
  const foundComments = productsData.find(c => c.id.toString() === id)
  const Comments = foundComments?.comentarios ?? [];
  return Comments;
}