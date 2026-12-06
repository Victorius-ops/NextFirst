import { promises as fs } from "node:fs"
import path from "node:path"
import { randomUUID } from "node:crypto"
import { auth } from "@/auth"

export async function GET() {
    const session = await auth()

    if (!session?.user) {
        return Response.json(
            {error: "Необходимо войти"},
            {status: 401}
        )
    }

    const filePath = path.join(
        process.cwd(),
        "data",
        "tasks.json"
    )
    
    const content = await fs.readFile(filePath, "utf-8")

    const tasks = JSON.parse(content)

    return Response.json(tasks)
}

export async function POST(request: Request) {
    let body: unknown

    try {
        body = await request.json()
    } catch {
        return Response.json(
            { error: "Отправьте корректный JSON" },
            { status: 400 }
        )
    }

    if (typeof body !== "object" || body === null || !("title" in body) || typeof body.title !== "string") {
        return Response.json(
            { error: "Название задачи обязательно" },
            { status: 400 }
        )
    }

    const title = body.title.trim()

    if (title.length < 3) {
        return Response.json(
            { error: "Минимум 3 символа" },
            { status: 400 }
        )
    }

    const filePath = path.join(
        process.cwd(),
        "data",
        "tasks.json"
    )

    const content = await fs.readFile(filePath, "utf-8")
    const tasks = JSON.parse(content)

    const newTask = {
        id: randomUUID(),
        title: title,
        completed: false
    }

    tasks.push(newTask)

    await fs.writeFile(
        filePath,
        JSON.stringify(tasks, null, 2),
        "utf-8"
    )

    return Response.json(
        newTask,
        { status: 201 }
    )
}

// const response = await fetch("/api/tasks", {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json"
//     },
//     body: JSON.stringify({
//         title: "Моя первая задача через POST"
//     })
// })

// const result = await response.json()
// console.log(response.status)
// console.log(result)

// fetch("/api/tasks")

// fetch("/api/tasks", {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/json",
//         "Accept": "application/json"
//     },
//     body: JSON.stringify({
//         title: "Изучить Post"
//     })
// })