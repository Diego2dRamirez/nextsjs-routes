'use client';
import { User } from "@/app/lib/definitions";
import { getUsers } from "@/app/lib/users";
import { useEffect, useState } from "react";
import UserCards from "./Card";

export default function Pagination() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState<number>(1)
  useEffect(() => {
    getUsers(page, 2).then(setUsers).catch(console.error);
  }, [page])


  return (
    <div className="grid grid-cols-2 justify-self-center gap-5 mt-5">
      {
        users.map((user: User) => (
          <UserCards key={user.id} user={user} />
        )
        )
      }

      <button
        className="bg-gray-800 py-2 px-3 rounded-lg cursor-pointer hover:bg-gray-900 duration-200 ease-in-out disabled:bg-red-500"
        onClick={() => setPage(p => p - 11)}
        disabled={page == 1}
      >
        Anterior
      </button>
      <button
        className="bg-gray-800 py-2 px-3 rounded-lg cursor-pointer hover:bg-gray-900 duration-200 ease-in-out "
        onClick={() => setPage(p => p + 1)}

      >
        Siguiente
      </button>
    </div>

  )
}
