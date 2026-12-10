

function formatUser(
  name: string,
  age: number,
  city?: string
): string {
    if (city === undefined) {
        return `${name}, ${age} лет, город: Не указан`
    }
  return `${name}, ${age} лет, город: ${city}`
}
console.log(formatUser("Егор", 20, "Батуми"))
console.log(formatUser("Иван", 25))

function formatPrice(
  price: number,
  value?: `RUB` | `USD`
) : string {
  if (value === `RUB`|| value === undefined) {
    const value =`RUB`
    return `${price} ${value}`
  }
  return `${price} ${value}`
}
console.log(formatPrice(1500));
console.log(formatPrice(100, "USD"));  

type Role = "admin" | "editor" | "user";

type Permission = {
  canEdit: boolean;
  canDelete: boolean;
  canPublish: boolean;
};
const rolePermissions: Record<Role, Permission> = {
  admin: {
    canEdit:true,
    canPublish:true,
    canDelete:true
  },
  editor: {
    canEdit:true,
    canPublish:true,
    canDelete:false
  } ,
  user: {
    canEdit:false,
    canPublish:false,
    canDelete:false
  }
}
function canDelete(role: Role): boolean {
  return rolePermissions[role].canDelete
}
console.log(canDelete("admin"));  // true
console.log(canDelete("editor")); // false
console.log(canDelete("user"));   // false

type Theme = "light" | "dark" | "ocean";
type ThemeDescription = {
  background:string,
  text: string
}

const themeColors = {
  light: { background: "#ffffff", text: "Light theme approved"},
  dark: { background: "#000000", text: "Dark theme approve"},
  ocean: { background: "#1d7cf8", text: "Ocean theme approve"},
} satisfies Record<Theme, ThemeDescription >

function wrapValue<T>(value: T): { value: T } {
  return {value : value}
}
console.log(wrapValue(100));
// { value: 100 }

console.log(wrapValue("Привет"));
// { value: "Привет" }

console.log(wrapValue(true));
// { value: true }

function getLast<T>(items: readonly T[]): T | undefined {
  if (items === undefined || items.length === 0 ) {
    return undefined
  }
  return items[items.length - 1]
}
console.log(getLast([10, 20, 30]))
console.log(getLast(["a", "b"]))
console.log(getLast([]))
console.log(getLast([
  { id: 1, name: "Егор" },
  { id: 2, name: "Иван" }
]))


function getName<T extends { name: string }>(
  obj: T
): string {
  return obj.name
}
console.log(getName({ name: "Егор" }))
console.log(getName({ name: "Иван", age: 25 }))
// console.log(getName({ age: 20 })) Error: Object literal may only specify known properties, and 'age' does not exist in type '{ name: string; }'.

const users = [
  { id: 1, name: "Егор" },
  { id: 2, name: "Иван" },
  { id: 3, name: "Алексей" }
];

const products = [
  { id: 1, title: "Ноутбук", price: 80000 },
  { id: 2, title: "Мышка", price: 2500 }
];


function findById<T extends { id: number }>(
  items: readonly T[],
  id: number
): T | undefined {
const findItems = items.find((item) => item.id === id)
 return findItems
}

console.log(findById(users, 2));
// { id: 2, name: "Иван" }

console.log(findById(products, 1));
// { id: 1, title: "Ноутбук", price: 80000 }

console.log(findById(users, 999));
// undefined


const user2 = {
  id: 1,
  name: "Егор",
  age: 20,
  isAdmin: true
};

function getProperty<
  T extends object,
  K extends keyof T
>(
  obj: T,
  key: K
): T[K] {
  return obj[key]
}
console.log(getProperty(user2, "name"))
console.log(getProperty(user2, "age"))
console.log(getProperty(user2, "isAdmin"))
// console.log(getProperty(user2, "email")) Error: Argument of type '"email"' is not assignable to parameter of type '"age" | "name" | "id" | "isAdmin"'.
function updateProperty<
  T extends object,
  K extends keyof T
> ( obj: T,
  key: K,
value: T[K]) : T[K] | undefined  {
  if (typeof obj[key] !== typeof value){
    return undefined
  }
  obj[key] = value;
  return value;
}
console.log(updateProperty(user2, "age", 21))
console.log(updateProperty(user2, "name", "Иван"))
// console.log(updateProperty(user2, "age", "21"))


type Task = {
  id: number;
  title: string;
};

type TasksState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; tasks: Task[] }
  | { status: "error"; message: string }
  | { status: "cancelled"; reason: string }
  | { status: "paused"; seconds: number }



function getStateMessage(state: TasksState): string {
  switch (state.status) {
    case "idle": return `Ожидание` ;
    case "loading": return `Загрузка...` ;
    case "success": return `Загружено задач: ${state.tasks.length}`
    case "error": return `Ошибка: ${state.message}"`
    case "cancelled": return `Оnменено: ${state.reason}`
    case "paused": return `Приостановлено на ${state.seconds} секунд`
    default: {
      const impossible: never = state;
      return impossible;
    }
  }
}
console.log(getStateMessage({
  status: "paused",
  seconds: 15
}))
