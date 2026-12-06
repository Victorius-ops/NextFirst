import { auth, signIn, signOut } from "@/auth";
import { Suspense } from "react";


async function HomeContent() {
    const session = await auth();

    return (
        <main>
            <h1>DevBoard</h1>

            {session ? (
                <>
                    <p>Привет, {session.user?.name}</p>

                    <form
                        action={async () => {
                            "use server";
                            await signOut();
                        }}
                    >
                        <button type="submit">
                            Выйти
                        </button>
                    </form>
                </>
            ) : (
                <form
                    action={async () => {
                        "use server";
                        await signIn("github", {
                            redirectTo: "/dashboard",
                        });
                    }}
                >
                    <button type="submit">
                        Войти через GitHub
                    </button>
                </form>
            )}
        </main>
    );
}

export default function HomePage() {
    return (
        <Suspense fallback={<p>Загрузка DevBoard...</p>}>
            <HomeContent />
        </Suspense>
    );
}


// app/page.tsx -> /
// app/about/page.tsx -> /about
// app/dashboard/settings
// /shop/products

