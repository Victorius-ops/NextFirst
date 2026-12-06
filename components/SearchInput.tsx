"use client";

import {
  useRouter,
  usePathname,
  useSearchParams,
} from "next/navigation";

export default function SearchInput() {
  const router = useRouter();
//   router.replace("/users?query=Alex")

  const pathname = usePathname();
// /users?query=Alex -> /users
// /products/5?tab=reviews -> /products/5


  const searchParams = useSearchParams();
//   /users?query=Alex -> query = "Alex"


  function handleSearch(value: string) {
    // Создаём копию параметров URL
    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (value.trim()) {
      // Добавляем или обновляем query
      params.set("query", value);
    } else {
      // Удаляем query, если поиск пустой
      params.delete("query");
    }

    // Формируем новый URL
    const queryString = params.toString();

    const url = queryString
      ? `${pathname}?${queryString}`
      : pathname;

    // Обновляем адрес
    router.replace(url, { scroll: false });
  }

  return (
    <input
      type="search"
      placeholder="Поиск пользователя..."
      defaultValue={searchParams.get("query") ?? ""}
      onChange={(event) => {
        handleSearch(event.target.value);
      }}
    />
  );
}


// const params = new URLSearchParams(
//   "category=phones&sort=price"
// );

// params.set("query", "samsung");
// params.delete("sort");

// console.log(params.toString());

// Result: params = "category=phones&query=samsung"

// Почему нельзя просто написать searchParams.set("query", "phone") после useSearchParams()?
// useSearchParams() возвращает неизменяемый объект
// Если пользователь открыл /products?query=macbook, что появится в input благодаря defaultValue?
// defaultValue - значение по умоланию, в input будет значение macbook