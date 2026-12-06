"use client";

type Props = {
    error: Error & { digest?: string };
    reset: () => void;
}

export default function ErrorPage({ error,reset }: Props) {
    console.log(error.message)
    return (
        <main>
            <h1>Произошла ошибка!</h1>
            <p>Не удалось загрузить пользователей</p>
            <button onClick={() => reset()}>Попробовать снова</button>
        </main>
    )
}