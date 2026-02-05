import { Params } from "@/app/lib/definitions";
import { getProduct } from "@/app/lib/products";
import { Metadata } from "next";
import Link from "next/link";


export const generateMetadata = async ({ params }: Params): Promise<Metadata> => {
  const { id } = await params;
  return {
    title: `Product ${id}`
  }
}

export default async function ProductDetail({ params }: Params) {
  const { id } = await params;

  const product = await getProduct(id)


  return (
    <article className="border border-white w-full flex justify-center items-center gap-5">
      <img src="https://placehold.co/300x300" alt="" />
      <div>
        <p><strong><i>Nombre:</i></strong> {product.nombre}</p>
        <p><strong><i>Precio:</i></strong> ${product.precio}</p>
        <p><strong><i>Caracteristicas:</i></strong> <br /> {product.caracteristicas}</p>
        {/* <p><strong><i>Puntuación:</i></strong> {product.puntuacion} {" "} {"⭐".repeat(product.puntuacion)}</p> */}
        <p> <strong><i>Puntuación:</i></strong> {product.puntuacion}{" "} {Array.from({ length: 5 }, (_, i) => (<span key={i}>{i < product.puntuacion ? "★" : "☆"}</span>))} </p>

        <Link href={`/products/${product.id}/comments`}
          className="text-red-700"
        >
          Comentarios...
        </Link>
      </div>
    </article>
  )
}