import { Params } from "@/app/lib/definitions";

export default async function ProductDetail({ params }: Params) {
  const { id } = await params;

  return (
    <h1>Producto {id}</h1>
  )
}