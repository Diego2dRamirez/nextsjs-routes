import { Params } from "@/app/lib/definitions"
import { getComments } from "@/app/lib/products";
import Link from "next/link";

export default async function Comments({ params }: Params) {
  const { id } = await params;
  const comments = await getComments(id)

  return (
    <section className="flex flex-col gap-4 p-5">
      <h1>Comments Page </h1>
      <p>Aquí deben de aparecer todos los usuarios que hicieron comentarios </p>
      <div className="grid grid-cols-3 gap-5 w-full">
        {
          comments.map(c =>
            <article className="border-4 border-gray-600 rounded-2xl p-5 shadow-xl shadow-gray-600">
              <h3 className="italic font-semibold">{c.usuario}</h3>
              <p className="italic text-xs">{c.fecha}</p>
              <p>"{c.texto}"</p>
              <Link href={`/products/${id}/comments/${c.id}`} 
              className="bg-gray-500 py-2 px-3 rounded my-4 inline-block hover:bg-gray-400 duration-200 ease-in-out"
              >
                ver más comentarios
              </Link>
            </article>
          )
        }
      </div>
    </section>
  )
}