// // interface User {
// //     id: number;
// //     name: string;
// //     // age?: number;
// //     // age: number | undefined;
// // }

// // interface Person extends User {
// //     money: number;
// // }

// // type Admin = Person & { // Intersection Type (Пересечение типов)
// //     permissions: string[];
// // }

// // type Status = "active" | "blocked";

// // const admin: Admin = {
// //   id: 1,
// //   name: "Егор",
// //   money: 100000,
// //   permissions: ["create", "delete", "edit"]
// // };

// // function greet(name: string, age?: number) {
// //     console.log(name, age)
// // }

// // interface User {
// //   id: number;
// //   name: string;
// //   role: string;
// //   avatarUrl?: string
// // }

// // const user: User = {
// //   id: 1,
// //   name: "Алексей",
// //   role: "admin"
// // };

// // user.id = 10;
// // const avatar = user.avatarUrl?.toUpperCase() ?? "Аватар отсутствует" 
// // console.log(avatar);

// // const age: number | undefined = undefined;

// // console.log(age ?? 18) // 18

// // function printId(id: string | number) {
// //     if (typeof id === "string") {
// //         console.log(id.toUpperCase())
// //     } else {
// //         console.log(id.toFixed(2))
// //     }
// // }
 
// // class User {
// //     name: string;
// //     age: number;

// //     constructor(name: string, age: number) {
// //         this.name = name;
// //         this.age = age;
// //     }

// //     getAge(): number {
// //         return this.age;
// //     }

// //     changeName(newName: string): void {
// //         this.name = newName;
// //     }
// // }

// // const user = new User("Алексей", 24)
// // const user2 = new User("Елена", 40)
// // console.log(user.getAge())
// // console.log(user2.getAge())

// // function formatValue(params: number | string | null): string {
// //     if( typeof params === `string`) {
// //         return params.trim().toUpperCase()
// //     } else if (typeof params === `number`) { 
// //         return params.toFixed(2)
// //     } else {
// //         return "Нет данных"
// //     }
// // }

// // formatValue("   hello    ")

// // let data: unknown = "Hello";
// // if (typeof data === "string") {
// //     data.toUpperCase()
// // } else if (typeof data === "number") {
// //     data.toFixed(2)
// // }
// // const data = [1,2,3,4]

// // if (Array.isArray(data))

// // const response: unknown = {
// //   id: 15,
// //   name: "Алексей",
// //   role: "admin",
// // };

// // function isUser(value: unknown): value is User {
// //   if (typeof value !== "object" || value === null) {
// //     return false;
// //   }

// //   if (!("id" in value) || typeof value.id !== "number") {
// //     return false;
// //   }

//   // if (!("name" in value) || typeof value.name !== "string") {
//   //   return false;
//   // }

// //   if (
// //     !("role" in value) ||
// //     (value.role !== "admin" && value.role !== "user")
// //   ) {
// //     return false;
// //   }

// //   if (
// //     "avatarUrl" in value &&
// //     value.avatarUrl !== undefined &&
// //     typeof value.avatarUrl !== "string"
// //   ) {
// //     return false;
// //   }

// //   return true;
// // }

// // if (isUser(response)) {
// //   console.log(response.name.toUpperCase());
// // } else {
// //   console.log("Некорректный пользователь");
// // }

// interface Task {
//     id:number;
//     name: string;
//     title:string
// }

// // interface TasksState {
// //   loading: boolean;
// //   tasks?: Task[];
// //   error?: string;
// // }

// type TasksState =
//   | { status: "idle" }
//   | { status: "loading" }
//   | { status: "success"; tasks: Task[] }
//   | { status: "error"; message: string };

// const state1: TasksState = {
//   status: "loading"
// };

// const state2: TasksState = {
//   status: "success",
//   tasks: []
// };

// const state3: TasksState = {
//   status: "error",
//   message: "Не удалось загрузить задачи"
// };


// function Tasks({ state }: { state: TasksState }) {
//   if (state.status === "idle") {
//     return <p>Ожидание</p>;
//   }

//   if (state.status === "loading") {
//     return <p>Загрузка...</p>;
//   }

//   if (state.status === "error") {
//     return <p>{state.message}</p>;
//   }

//   // Здесь TypeScript знает, что status === "success"
//   return (
//     <ul>
//       {state.tasks.map(task => (
//         <li key={task.id}>{task.title}</li>
//       ))}
//     </ul>
//   );
// }

// const matrix = [
//   [1, 2, 3],
//   [4, 5, 6],
//   [7, 8, 9]
// ];
// matrix[0][1]



// type Task = {
//     id: number;
//     title: string;
// }

// type TasksState = 
//     | { status: "idle" }
//     | { status: "loading" }
//     | { status: "success"; tasks: Task[] }
//     | { status: "error"; message: string }
//     | { status: "cancelled"; reason: string };

// function getStateMessage(state: TasksState): string {
//     switch (state.status) {
//         case "idle":
//             return "Ожидание";
//         case "loading":
//             return "Загрузка..."
//         case "success":
//             return `Загружено задач ${state.tasks.length}`
//         case "error":
//             return `Ошибка: ${state.message}`
//         case "cancelled":
//             return `Отменено: ${state.reason}`
//         default: {
//             const impossible: never = state;
//             return impossible
//         }
//     }
// }

// interface User {
//     readonly id: number;
//     name: string;
//     role: string;
//     avatarUrl?: string
// }

// // type UserKey =
// //   | "id"
// //   | "name"
// //   | "role"
// //   | "avatarUrl";

// function getField(user: User, field: keyof User) {
//     return user[field]
// }

// // console.log(user.name)
// // console.log(user["name"])

// const user = {
//     id: 1,
//     name: "Grisha",
//     role: "admin"
// }

// getField(user, "id")


// interface User {
//     readonly id: number;
//     name: string;
//     role: "admin" | "user" | "creator" | "media";
//     avatarUrl?: string
// }

// type UserName = User["name"] // string
// type UserRole = User["role"]

// let b: UserRole = "sdasd"

// Number.MAX_SAFE_INTEGER
// let money: bigint = BigInt("9999999999999999999999999999999999")
// typeof 2

// const statuses = ["todo", "in_progress", "done"] as const

// type Status = typeof statuses[number]

// type Theme = "light" | "dark" | "violet"

// const colors = {
//     light: "#ffffff",
//     dark: "#000000",
//     violet: "#a71313"
// } satisfies Record<Theme, string>;


// type Config = Record<string, string | number>;

// const settings = {
//   port: 3000,
//   host: "localhost"
// } satisfies Config;

// settings.port.toFixed(2); 


// const grades: Record<string, number> = {
//     Ivan: 5,
//     Petr: 4,
//     Oleg: 2
// }

// console.log(grades.Ivan)

// function getNumber(value: number): number {
//   return value;
// }

// function getString(value: string): string {
//   return value;
// }

// // function getValue(value: any): any {
// //   return value;
// // }

// // const result = getValue("Hello");
// // result.toFixed(2)

// function getValue<T>(value: T): T[] {
//     return [value]
// }

// getValue(1)
// getValue("123")
// getValue(true)

function getFirst<T>(value: T[]): T | undefined {
    if (value.length = 0) {
        return undefined
    }
    return value[0]
}

getFirst([1, "2", 3]);         // T = number[]
getFirst(["a", "b"]);        // T = string[]
getFirst([]);                // undefined


function getData<T>(data: T): T {
    return data 
}

const user = getData({
    name: "Egor",
    age: 20
})

console.log(user.name)
console.log(user.age)