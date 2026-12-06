import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";

export const {
    handlers, // HTTP-обработчик Auth.js 
    auth, // Проверить сессию на сервере
    signIn, // Начать вход
    signOut // Завершить сессию приложения
} = NextAuth({
    trustHost: true,
    providers: [GitHub, Google],
    session: {
        maxAge: 60*60*24*7, // 7 дней
        strategy: "jwt"
    },
    callbacks: {
        async jwt({ token, account }) {
            if (account) {
                const isAdmin =
                    account.provider === "github" &&
                    Boolean(process.env.AUTH_ADMIN_GITHUB_ID) &&
                    account.providerAccountId === process.env.AUTH_ADMIN_GITHUB_ID
                
                token.role = isAdmin ? "ADMIN" : "USER"
            }
            return token
        },
        async session({ session, token }) {
            if (session.user) {
                session.user.role = token.role === "ADMIN" ? "ADMIN" : "USER"
            }
            return session
        }
    }
})


// handlers
// auth

// export const a = NextAuth({providers: [GitHub, Google]})
// a.handlers
// a.auth

// const result = {
//     handlers: { /* GET и POST */ },
//     auth: function() {},
//     signIn: function() {},
//     signOut: function() {}
// };
