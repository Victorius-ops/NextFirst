"use server"

export async function createTask(
    prevState: {error: string | null}, 
    formData: FormData
) {

    const priorityRaw = formData.get("priority")

    if (typeof priorityRaw !== "string" || !priorityRaw.trim()) {
        return { error: "Укажите приоритет" }
    }

    const priority = Number(priorityRaw)

    if (!Number.isInteger(priority) || priority < 1 || priority > 5) {
        return { error: "Приоритет должен быть от 1 до 5" }
    }



    // console.log("Server Action работает!")
    const rawTitle = formData.get("title")

    if (typeof rawTitle !== "string") {
        return { error: "Некорректное название" }
    }

    const title = rawTitle.trim()

    if (title.length < 3) {
        return { error: "Минимум 3 символа" }
    }

    if (title.length > 100) {
        return { error: "Максимум 100 символов" }
    }

    console.log("Создаём задачу: ", title)
    return { error: null }
}