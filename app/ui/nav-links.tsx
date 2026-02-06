'use client'
import Link from "next/link"
import { usePathname } from "next/navigation"
import clsx from "clsx"

const links = [
  {
    name: 'Home',
    to: '/',
  },
  {
    name: 'About',
    to: '/about',
  },
  {
    name: 'Blog',
    to: '/blog',
  },
  {
    name: 'CallAPI',
    to: '/callApi',
  },
  {
    name: 'Contact',
    to: '/contact',
  },
  {
    name: 'Products',
    to: '/products'
  },
  {
    name: 'Images',
    to: '/images'
  },
  {
    name: 'Parallels',
    to: '/parallels'
  }
]

export default function NavLinks() {
  const pathname = usePathname();

  console.log(pathname);


  return (
    <>
      {
        links.map(link => (
          <Link key={link.name} href={link.to}
            className={clsx(
              "border border-red-50 p-2 rounded text-center hover:bg-gray-500 duration-200 ease-in-out",
              pathname === link.to ? 'text-blue-400' : 'text-blue-50'
            )}
          >
            {link.name}
          </Link>
        ))
      }

    </>
  )
}