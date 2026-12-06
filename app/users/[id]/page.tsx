import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "@/styles/ProjectsDetails.module.css"

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    city: string;
    street: string;
  };
};

async function getUser(id: string): Promise<User | null> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    if (response.status === 404) {
        return null
    }
    if (!response.ok) {
        throw new Error("Не удалось загрузить пользователя")
    }
    const user: User = await response.json()
    return user
}

type Props = {
    params: Promise<{
        id: string;
    }>
}

export default async function UserPage({ params }: Props) {
    
    const { id } = await params;

    const user = await getUser(id);

    if (!user) {
        notFound()
    }
    
    return (
        <main>
            <div className={styles.mainSection}>
                <div className={styles.wrapper}>
                    <h1>{user.name}</h1>
                    <p className={styles.moreInfo}>Логин: {user.username}</p>
                    <p className={styles.moreInfo} >Email: {user.email}</p>
                    <p className={styles.moreInfo}>Телефон: {user.phone}</p>
                    <p>Сайт: {user.website}</p>
                </div>

                <div className={styles.wrapper}>
                    <h2>Адрес</h2>
                    <p className={styles.moreInfo}>Город: {user.address.city}</p>
                    <p className={styles.moreInfo}>Улица: {user.address.street}</p>
                </div>
            </div>
            <Link href="/users">Вернуться к пользователям</Link>
        </main>
    )
}