import "server-only"

import { promises as fs } from "node:fs"
import path from "node:path"
import { randomUUID } from "node:crypto"

export interface Task {
    id: string
    title: string 
    completed: boolean 
}

const filePath = path.join(process.cwd(), "data", "tasks.json")

async function readTasks(): Promise<Task[]> {
    try {
        const content = await fs.readFile(filePath, "utf-8")
        return JSON.parse(content) as Task[]
    } catch (error) {
        if (
            (error as NodeJS.ErrnoException).code === "ENOENT"
        ) {
            return []
        }
        throw error
    }
}

async function writeTasks(tasks: Task[]) {
  await fs.mkdir(path.dirname(filePath), {
    recursive: true,
  })

  await fs.writeFile(
    filePath,
    JSON.stringify(tasks, null, 2),
    "utf-8"
  )
}

export async function getTasks() {
  return readTasks()
}

export async function getTask(id: string) {
  const tasks = await readTasks()

  return tasks.find((task) => task.id === id) ?? null
}

export async function saveTask(title: string) {
  const tasks = await readTasks()

  const task: Task = {
    id: randomUUID(),
    title,
    completed: false,
  }

  tasks.push(task)
  await writeTasks(tasks)

  return task
}

export async function removeTask(id: string) {
  const tasks = await readTasks()
  const task = tasks.find((item) => item.id === id)

  if (!task) {
    return false
  }

  const updatedTasks = tasks.filter(
    (item) => item.id !== id
  )

  await writeTasks(updatedTasks)

  return true
}


export async function updateTaskInStore(
  id: string,
  title: string
) {
  const tasks = await readTasks()
  const task = tasks.find((item) => item.id === id)

  if (!task) {
    return false
  }

  task.title = title

  await writeTasks(tasks)

  return true
}