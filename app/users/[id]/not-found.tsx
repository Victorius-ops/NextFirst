import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h1>404 — Страница не найдена</h1>
      <p>Такого пользователя не существует.</p>

      <Link href="/users">
        Вернуться к пользователям
      </Link>
    </div>
  );
}