import Cards from "../ui/products/Cards";
import { getAllProducts } from "../lib/products";

export default async function ProductsPage() {
  const products = await getAllProducts()

  return (
    <main className="w-full">
      <h1>Products Page</h1>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-3.5 p-5">
        {
          products.map(product => (
            <Cards key={product.id} product={product} />
          ))
        }
      </section>
    </main>
  )
}