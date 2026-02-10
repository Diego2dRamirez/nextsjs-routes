export async function getUsers(page: number, limit: number) {
  const res = await fetch(`https://jsonplaceholder.typicode.com/users?_page=${page}&_limit=${limit}`);

  if (!res.ok) throw new Error("Error fetching users")

  const data = await res.json()

  return data;
}