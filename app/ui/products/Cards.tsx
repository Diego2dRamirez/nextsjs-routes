import Link from "next/link"
import type { ProductProps } from "../../lib/definitions"

export default function Cards({ product }: ProductProps) {

  return (
    <article className="flex flex-col items-center border border-white shadow-lg shadow-white p-5">
      <img src="https://placehold.co/200x200" alt="nombre" className="rounded-xl" />

      <h2>Nombre: {product.nombre}</h2>
      <p>Precio: ${product.precio}</p>
      <p>Puntuacíon: {product.puntuacion}</p>
      <Link href={`/products/${product.id}`}
      className="rounded py-2 px-3 bg-green-800 mt-2 hover:bg-green-600 duration-200 ease-in-out"
      >
        Leer mas...
      </Link>
    </article>

  )
}