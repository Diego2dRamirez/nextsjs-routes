import Link from "next/link";

export default function Notfound() {
  return (
    <main className="flex items-center justify-center h-screen w-full">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-gray-800">404</h1>
        <p className="text-2xl md:text-3xl font-light text-gray-600 mt-4"> Oops... Página no encontrada </p>
        <p className="text-gray-500 mt-2"> La página que buscas no existe o fue movida. </p>
        <Link href="/" className="mt-6 inline-block px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"> Volver al inicio </Link>
      </div>
    </main>
  )
}
