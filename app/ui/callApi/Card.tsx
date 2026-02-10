import { UserProps } from "@/app/lib/definitions";

export default function UserCards({ user }: UserProps) {

  return (
    <article className="border-2 border-red-800 bg-gray-700 rounded-2xl overflow-hidden">
      <img src="https://placehold.co/300x300" alt="" />
      <div className="p-4">
        <h2>{user.name}</h2>
        <span>{user.username}</span>
        <p>{user.email}</p>
        <p>{user.phone}</p>
        <p>@{user.website}</p>
      </div>
    </article>
  )


}