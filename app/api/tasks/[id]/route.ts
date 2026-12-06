import { promises as fs } from "node:fs"
import path from "node:path"

interface Task {
    id: string,
    title: string,
    completed: boolean
}

export async function PATCH(request: Request, { params }: { params: Promise<{id: string}> }) {
    const { id } = await params
    const body = await request.json()

    const filePath = path.join(
        process.cwd(),
        "data",
        "tasks.json"
    )
    
    const content = await fs.readFile(filePath, "utf-8")
    const tasks: Task[] = JSON.parse(content)

    const task = tasks.find((task) => task.id === id)

    if (!task) {
        return Response.json(
            {error: "Задача не найдена"},
            {status: 404}
        )
    }

    if (typeof body.completed !== "boolean") {
        return Response.json(
            {error: "completed должен быть boolean"},
            {status: 400}
        )
    }

    task.completed = body.completed

    await fs.writeFile(
        filePath,
        JSON.stringify(tasks, null, 2),
        "utf-8"
    )

    return Response.json(task)

}

// const response = await fetch("/api/tasks/1", {
//     method: "DELETE"
// })
// console.log(await response.json())


export async function DELETE(request: Request, { params }: { params: Promise<{id: string}> }) {
    const { id } = await params

    const filePath = path.join(
        process.cwd(),
        "data",
        "tasks.json"
    )
    
    const content = await fs.readFile(filePath, "utf-8")
    const tasks: Task[] = JSON.parse(content)

    const task = tasks.find((task) => task.id === id)

    if (!task) {
        return Response.json(
            {error: "Задача не найдена"},
            {status: 404}
        )
    }

    const updatedTasks = tasks.filter((task) => task.id !== id)

    await fs.writeFile(
        filePath,
        JSON.stringify(updatedTasks, null, 2),
        "utf-8"
    )

    return Response.json({
        message: "Задача удалена"
    })

}