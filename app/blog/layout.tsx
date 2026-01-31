import BlogNav from "../ui/blog/nav";


export default function BlogLayout({ children }: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <main className="w-full p-5">
      <h1>Blog Page</h1>
      <h3>Rutas Anidadas</h3>
      <div className="flex flex-col items-center p-5 w-full">
        <BlogNav />
      </div>
      <div>
        {children}
      </div>
    </main>
  )
}