
import Link from "next/link"

export default function ForbiddenPage() {
  return (
    <main>
      <h1>Доступ запрещён</h1>

      <p>
        У вас недостаточно прав для
        просмотра этой страницы.
      </p>

      <Link href="/dashboard">
        Вернуться назад
      </Link>
    </main>
  )
}
