import Link from "next/link"

export function Sidebar() {
  return (
    <aside>
      <h3>Меню кабинета</h3>

      <nav>
        <Link href="/dashboard">
          Обзор
        </Link>

        <Link href="/dashboard/settings">
          Настройки
        </Link>
      </nav>
    </aside>
  )
}