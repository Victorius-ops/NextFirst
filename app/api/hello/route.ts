export async function GET() {
    return Response.json({
        message: "Привет от сервера!",
        name: "Alex",
        age: 18,
        isDeveloper: true,
    })
}


// {
//   "name": "Alex",
//   "age": 18,
//   "isDeveloper": true
// }

// http://localhost:3000/api/hello

// Route Handler - серверная функция в Next.js, которая обрабатывает HTTP-запрос к определённому адресу
// GET /api/hello

// {
//   "message": "Привет от сервера!"
// }

// 200 - OK успешно получили данные
// 201 - Created - Успешно создали запись
// 400 - Bad Request - Отправили неправильные данные
// 404 - Not Found - не нашли нужную запись
// 500 - Internal Server Error - Ошибка на сервере

// {
//   "id": "123",
//   "title": "Изучить API",
//   "completed": false
// }
// Content-Type: application/json

// body
// {
//   "title": "Изучить API"
// }
