import Link from "next/link";
import styles from "@/styles/Header.module.css"

export function Header() {
    return (
        <header>
            <h2 className={styles.center}>DevBoard</h2>

            <nav className={styles.head}>
                <Link className={styles.oneElement} href="/">Главная</Link>
                <Link className={styles.oneElement} href="/about">О проекте</Link>
                <Link className={styles.oneElement} href="/projects">Проекты</Link>
                <Link className={styles.oneElement} href="/users">Пользователи</Link>
                <Link className={styles.oneElement} href="/dashboard">Кабинет</Link>
                <Link className={styles.oneElement} href="/tasks">Задачи</Link>
                <Link className={styles.oneElement} href="/admin">Панель управления</Link>
            </nav>
        </header>
    )
}