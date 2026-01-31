'use client'
import clsx from "clsx"
import Link from "next/link"
import { usePathname } from "next/navigation"

const links = [
  {
    name: 'Article 1', to: '/blog/article-1'
  },
  {
    name: 'Article 2', to: '/blog/article-2'
  },
]

export default function BlogNav() {
  const pathname = usePathname();

  return (
    <nav className="flex gap-2.5">
      {
        links.map(link => (
          <Link href={link.to} key={link.name}
            className={clsx(
              "border border-gray-400 py-2 px-2.5",
              {
                "bg-gray-400 border-white": pathname === link.to
              }
            )}
          >
            {link.name}
          </Link>
        ))
      }
    </nav>
  )
}