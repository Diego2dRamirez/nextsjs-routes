import { Params } from "@/app/lib/definitions";

export default async function CommnetDetail({ params }: Params) {
  const { id, commentId } = await params;

  return (
    <h1>Comentario {commentId} del Producto {id}</h1>
  )
}