import styles from "@/styles/About.module.css"

export default function AboutPage() {
  return (
    <section className={styles.projectCards}>
      <h1 className={styles.projectCard}>О проекте DevBoard</h1>
    <p className={styles.projectcardP}>
    Веб-приложение, объединяющее интерактивное резюме и систему управления пользователями. 
    Реализована авторизация по протоколу OAuth 2.0, личный кабинет для редактирования профиля 
    и динамический список участников с фильтрацией данных.
  </p>
  <ul className={styles.techStack}>
    <li className={styles.techStackLi}>OAuth 2.0</li>
    <li className={styles.techStackLi}>Фильтрация данных</li>
    <li className={styles.techStackLi}>Личный кабинет</li>
  </ul>
    </section>
  )
}