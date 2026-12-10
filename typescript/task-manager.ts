

// type Priority = "low" | "medium" | "high"
// type Task2 = {
//   id: number;
//   title: string;
//   completed: boolean;
//   priority:Priority
// };

// const tasks: Task2[] = [
//   { id: 1, title: "Настроить проект и репозитории", completed: true, priority: "high" },
//   { id: 2, title: "Сверстать главную страницу", completed: true, priority: "high" },
//   { id: 3, title: "Подключить API авторизации", completed: false, priority: "high" },
//   { id: 4, title: "Добавить фильтрацию задач по статусу", completed: false, priority: "medium" },
//   { id: 5, title: "Оптимизировать загрузку изображений", completed: false, priority: "low" },
//   { id: 6, title: "Написать юнит-тесты для корзины", completed: true, priority: "medium" },
//   { id: 7, title: "Обновить документацию в README", completed: false, priority: "low" },
//   { id: 8, title: "Исправить баг с отображением модального окна", completed: false, priority: "high" },
//   { id: 9, title: "Провести рефакторинг старых компонентов", completed: false, priority: "medium" }
// ]

// const priorityLabels = {
//     low: `Низкий`,
//     medium: `Средний`,
//     high: `Высокий`
// } satisfies Record<Priority, string>

// // function getPriorityLabel(value: Priority) : string {
// //   return priorityLabels[value]
// // }

// function getPriorityLabel(value: Priority) : string{
//     switch (value) {
//       case "low": return priorityLabels.low
//       case "medium": return priorityLabels.medium
//       case "high": return priorityLabels.high
//       default: {
//         const impossible: never = value;
//         return impossible;
//       }
//     }
// }

// function findById<T extends { id: number }>(
//   items: readonly T[],
//   id: number
// ): T | undefined {
//   const foundItem = items.find((item) => item.id === id)
//   return foundItem
// }

// function getTaskInfo( value: Task2) : string {
//     return `${value.title} - ${getPriorityLabel(value.priority)} приоритет - ${value.completed ? `Задача выполнена` : `Задача не выполнена`} `
// }
// console.log(getTaskInfo({
//   id: 18,
//   title: "Изучить Generics",
//   completed: false,
//   priority: "high"
// }));

// console.log(getTaskInfo({
//   id: 1,
//   title: "Изучить Generics",
//   completed: true,
//   priority: "medium"
// }));




// // function getProperty<T extends Task2, K extends keyof T>(
// //   value: T | null | undefined,
// //   attach: K
// // ): string | undefined {
// //   if (value != null && attach !== undefined) {
// //     return typeof value[attach];
// //   }
// //   return undefined
// // }

// function getProperty<T extends Task2, K extends keyof T>(
//   value: T,
//   attach: K
// ): T[K] {
//   return value[attach]
// }

// const task: Task2 ={
//     id:12,
//     title: `Сделать Дело`,
//     completed: false,
//     priority: `medium`
// }
// console.log(getProperty(task, "title"))
// console.log(getProperty(task, "completed"))
// console.log(getProperty(task, "priority"))
// console.log(getProperty(task, "description"))

// type TasksState2 = 
//   | { status: "idle" }
//   | { status: "loading" }
//   | { status: "success"; tasks: Task[] }
//   | { status: "error"; message: string }
//   | { status: "cancelled"; reason: string }

//   function getStateTask(state: TasksState2): string {
//   switch (state.status) {
//     case "idle": return `Ожидание` ;
//     case "loading": return `Загрузка...` ;
//     case "success": return `Загружено задач: ${state.tasks.length}`
//     case "error": return `Ошибка: ${state.message}"`
//     case "cancelled": return `Отменено: ${state.reason}`
//     default: {
//       const impossible: never = state;
//       return impossible;
//     }
//   }
// }




// console.log(a);
// var a = 10;

// console.log(b);
// let b = 20;

// sayHello(); // Hello

// // function sayHello() {
// //   console.log("Hello");
// // }

// var sayHello = () => {
//     console.log("Hello");
// };

// // <ul id="tasks">
// //   <li data-id="1">Задача 1</li>
// //   <li data-id="2">Задача 2</li>
// //   <li data-id="3">Задача 3</li>
// // </ul>

// // const list = document.getElementById("tasks");

// // list.addEventListener("click", (event) => {
// //   const target = event.target;

// //   if (!(target instanceof Element)) {
// //     return;
// //   }

// //   const item = target.closest("li[data-id]");

// //   if (!item || !list.contains(item)) {
// //     return;
// //   }

// //   console.log(item.dataset.id);
// // });

// // CORS 


// const [firstName, setFirstName] = useState("Alex");
// const [lastName, setLastName] = useState("Smith");

// const full_name = `${firstName} ${lastName}`

