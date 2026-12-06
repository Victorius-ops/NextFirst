import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>404 — Страница не найдена</h1>
      <p>Такого проекта не существует.</p>

      <Link href="/projects">
        Вернуться к проектам
      </Link>
    </div>
  );
}