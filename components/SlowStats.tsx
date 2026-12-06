export default async function SlowStats() {

    await new Promise((resolve) => {
        setTimeout(resolve, 2000);
    })

    return (
        <section>
            <h2>Статистика</h2>
            <p>Активных проектов: 4</p>
            <p>Всего клиентов: 10</p>
        </section>
    )
}