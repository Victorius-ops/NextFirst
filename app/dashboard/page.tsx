import { auth } from "@/auth";
import SlowActivity from "@/components/SlowActivity";
import SlowStats from "@/components/SlowStats";
import { Suspense } from "react";
import { redirect } from "next/navigation";

async function DashboardContent() {
    const session = await auth();

    if (!session?.user) {
        redirect("/");
    }

    return (
        <main>
            <h1>Моя панель</h1>
            <p>Добро пожаловать в DevBoard!</p>

            <p>Имя: {session.user.name}</p>
            <p>Email: {session.user.email}</p>

            {session.user.image && (
                <img
                    src={session.user.image}
                    alt="Аватар"
                    width={80}
                    height={80}
                />
            )}

            <Suspense fallback={<p>Загрузка статистики...</p>}>
                <SlowStats />
            </Suspense>

            <Suspense fallback={<p>Загрузка активности...</p>}>
                <SlowActivity />
            </Suspense>
        </main>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<p>Проверяем авторизацию...</p>}>
            <DashboardContent />
        </Suspense>
    );
}