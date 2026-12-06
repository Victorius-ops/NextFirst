"use client";

import { useEffect, useState } from "react"
import styles from "@/styles/Tasks.module.css"

interface Task {
    id: string 
    title: string
    completed: boolean
}

export default function TasksPage() {

    const [tasks, setTasks] = useState<Task[]>([])
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(true)

    // Форма
    const [title, setTitle] = useState("")
    const [isPending, setIsPending] = useState(false)
    
    // Get - получение задач
    async function loadTasks() {
        const response = await fetch("/api/tasks")
        if (!response?.ok) {
            throw new Error("Не удалось загрузить задачи") 
        }
        const data: Task[] = await response.json()
        setTasks(data)
    }

    useEffect(() => {
        async function init() {
            try {
                await loadTasks()
            } catch (error) {
                if (error instanceof Error) {
                    setError(error.message)
                } else {
                    setError("Произошла неизвестная ошибка")
                }
            } finally {
                setLoading(false)
            }
        }
        init()
    }, [])

    // Post - добавление новой задачи

    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError("")
        setIsPending(true)

        try {
            const response = await fetch("/api/tasks", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: title
                })
            })
            if (!response.ok) {
                throw new Error("Не удалось добавить задачу")
            }
            const newTask: Task = await response.json()
            setTasks((prev) => [...prev, newTask])
            setTitle("")
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        } finally {
            setIsPending(false)
        }
    }

    async function handleToggleTask(id: string, completed: boolean) {
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({completed: !completed})
            })

            if (!response.ok) {
                throw new Error("Не удалось обновить задачу")
            }

            const updatedTask: Task = await response.json()

            setTasks((prev) => prev.map((task) => task.id === id ? updatedTask : task))

        } catch(error) {
            if (error instanceof Error) {
                setError(error.message)
            }            
        }
    }

    async function handleDeleteTask(id: string) {
        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: "DELETE"
            })

            if (!response.ok) {
                throw new Error("Не удалось удалить задачу")
            }

            setTasks((prev) =>
                prev.filter((task) => task.id !== id)
            )

        } catch (error) {
            if (error instanceof Error) {
                setError(error.message)
            }
        }
    }

    return (
        <section>
            <h1>Мои задачи</h1>
            
            <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    value={title}
                    onChange={(event) => {setTitle(event.target.value)}}
                    placeholder="Введите задачу"
                />

                {
                    error && (
                        <p style={{color: "red"}}>
                            {error}
                        </p>
                    )
                }

                <button type="submit" disabled={isPending}>
                    {isPending ? "Добавляем..." : "Добавить"}
                </button>
            </form>

            {
                loading ? (
                    <p>Загрузка...</p>
                ) : (
                    <ul className={styles.wrapper}>
                        {
                            tasks.map((task) => (
                                <li key={task.id} className={styles.card}>
                                    <h3 className={styles.title}>{task.title}</h3>
                                    <button className={styles.button}
                                        onClick={() => handleToggleTask(task.id, task.completed)}
                                    > {task.completed ? "Отменить выполнение" : "Выполнение"}</button>
                                    <p className={styles.completed}>
                                        {task.completed ? "Выполнена" : "Не выполнена"}
                                    </p>
                                    <button onClick={() => handleDeleteTask(task.id)} className={styles.button}>Удалить</button>
                                </li>
                            ))
                        }
                    </ul>
                )
            }
        </section>
    )
}