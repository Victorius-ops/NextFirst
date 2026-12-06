import Link from "next/link"
import styles from "@/styles/Projects.module.css"
import { projects } from "@/data/projects"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Мои проекты | DevBoard",
  description: "Список моих проектов на Next.js"
}

export default function ProjectsPage() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>Мои проекты</h1>
      <div className={styles.projects}>
        {
          projects.map((project) => (
            <div
              key={project.id}
              className={styles.card}
            >
              <h2 className={styles.cardTitle}>{project.title}</h2>
              <p>{project.description}</p>
              <Link href={`/projects/${project.id}`} className={styles.link}>Открыть проект</Link>
            </div>
          ))
        }
      </div>
    </main>
  )
}
