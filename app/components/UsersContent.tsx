import { getUsers } from "../lib/users"
import { UserList } from "./UserList"

type UsersContentProps = {
  searchQuery: string
}

export const UsersContent = async ({ searchQuery }: UsersContentProps) => {
  const users = await getUsers(searchQuery)
  return <UserList users={users} />
}
