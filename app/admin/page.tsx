
import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Suspense } from "react";
import UserRole from "@/typescript/TSTrain1";

async function AdminContent() {
    const session = await auth();

    if (!session) {
        redirect("/dashboard");
    }

    if (session.user.role !== "ADMIN") {
        redirect("/403");
    }

    return (
        <main>
            <h1>Панель администратора</h1>

            {session.user.image && (
                <Image
                    src={session.user.image}
                    alt="Аватар администратора"
                    width={120}
                    height={120}
                />
            )}

            <p>Привет, {session.user.name}!</p>

            <p>Твоя роль: {session.user.role}</p>

            <button style={{ backgroundColor: 'velvet', color: 'black', padding: '6px', borderRadius:'40px', fontWeight:'600'}}><Link href="/dashboard">
                Вернуться в DevBoard
            </Link></button>
            <UserRole />
        </main>
    );
}

export default function AdminPage() {
    return (
        <Suspense fallback={<p>Проверяем доступ...</p>}>
            <AdminContent />
        </Suspense>
    );
}