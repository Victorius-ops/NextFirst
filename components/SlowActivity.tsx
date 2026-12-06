export default async function SlowActivity() {
  // Задержка 4 секунды
  await new Promise((resolve) => {
    setTimeout(resolve, 4000);
  });

  return (
    <section>
      <h2>Последняя активность</h2>

      <ul>
        <li>Создан проект DevBoard</li>
        <li>Добавлены новые пользователи</li>
        <li>Обновлена статистика</li>
      </ul>
    </section>
  );
}