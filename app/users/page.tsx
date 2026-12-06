import SearchInput from "@/components/SearchInput";
import Link from "next/link";
import styles from "@/styles/Users.module.css";

type User = {
  id: number;
  name: string;
  email: string;
  address: {
    city: string;
  }
}

type Props = {
  searchParams: Promise<{
    query?: string | string[];
  }>
}

async function getUsers(): Promise<User[]> {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  if (!response.ok) {
    throw new Error("Не удалось загрузить пользователей");
  }

  const users: User[] = await response.json();

  return users
}

export default async function UsersPage({ searchParams }: Props) {
  const users = await getUsers()
  const params = await searchParams;

  const query = typeof params.query === "string"
    ? params.query
    : "";

  const filteredUsers = users.filter((user) => user.name.toLowerCase().includes(query.toLowerCase()))

  return (
    <main>
      <h1>Список пользователей</h1>
      <SearchInput/>
      <p>Поисковый запрос: {query || "Не указан"}</p>
      <p>Найдено: {filteredUsers.length}</p>
      <div className= {styles.wrapper}>
      {
        filteredUsers.map((user) => (
          <div className={styles.card} key={user?.id}>
            <h2 className={styles.title}>{user?.name}</h2>
            <p className={styles.p}>Email: {user?.email} </p>
            <p className={styles.p}>Город: {user?.address?.city}</p>
            <Link className={styles.button} href={`/users/${user.id}`} >Перейти в профиль</Link>
          </div>
        ))
      }
      </div>
    </main>
  )
}