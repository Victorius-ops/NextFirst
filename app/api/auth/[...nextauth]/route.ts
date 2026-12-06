// /api/tasks/[id]
// /api/tasks/123

// [...nextauth] // cath-all маршрут
// /api/auth/signin
// /api/auth/signout
// /api/auth/callback/github
// /api/auth/session

import { handlers } from "@/auth";

export const {
    GET,
    POST
} = handlers

// export async function GET() {
//     return Response.json({
//         message: "Список задач"
//     });
// }
// https://api.github.com/users/