import { signIn } from "@/auth";

export default function LoginPage() {
    return (
        <main>
            <h1>Авторизация</h1>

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
        </main>
    );
}