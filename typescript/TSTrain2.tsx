

export default function PersonTS(){

type Role = "user" | "admin";

interface User {
  readonly id: number;
  name: string;
  role: Role;
  avatarUrl?: string;
}

type TaskStatus = "todo" | "in_progress" | "done";

interface Task {
  readonly id: number;
  title: string;
  status: TaskStatus;
  assigneeId?: number;
}

const users: User[] = [
  { id: 1, name: "Алексей", role: "admin" },
  { id: 2, name: "Мария", role: "user" },
  { id: 3, name: "Иван", role: "user" }
];

const tasks: Task[] = [
  { id: 1, title: "Создать API", status: "done" },
  { id: 2, title: "Сделать Dashboard", status: "todo" },
  { id: 3, title: "Написать тесты", status: "in_progress" },
  { id: 4, title: "Добавить поиск", status: "done" }
]
interface Person {
  name: string;
  age: number;
}
interface Employee extends Person {
    salary: number,
    position: string
}
interface TeamLead extends Employee{
    teamSize: number
}
function describeTeamLead(unit:TeamLead):string  {
    return `${unit.name}, ${unit.age}, ${unit.position}, Команда:${unit.teamSize}` 
}
const TeamLead1:TeamLead = {
    name: `Иван`,
    age: 28,
    salary: 400000,
    position: `Frontend Lead`,
    teamSize: 5
}
const TeamLead2:TeamLead = {
    name: `Олег`,
    age: 31,
    salary: 420000,
    position: `Frontend Lead`,
    teamSize: 3
}
const OneOf:Employee = {
    name: `Вазген`,
    age: 21,
    salary: 41765,
    position: `Worker`,
}
interface Product {
  readonly id: number;
  title: string;
  price: number;
  discount?: number;
  description?: string;
}

function getFinalPrice(product: Product): number {
    const discount = product.discount ?? 0;
    if (discount < 0 || discount> 100) {
        throw new Error ("Скидка должна быть в диапозоне от 0 до 100")
    }
    const TotalDiscount = (product.discount ??0 ) /100
    const TotalPrice = product.price - product.price*TotalDiscount
    return TotalPrice
}
function showFinalPrice(product: Product)  {
try {
  const finalPrice = getFinalPrice(product);
  return finalPrice
} catch (error: unknown) {
  if (error instanceof Error) {
    console.log('Ошибка расчёта:', error.message);
    return "Скидки на товар нет"
  }}
}

const Product1 = {
id: 25,
title: "Мышь игровая",
price: 2098,
discount: 12,
description: "Просто мышь"
}
const Product2 = {
id: 29,
title: "Full HD Monitor UltraWide",
price: 12900,
}

function formatInput(
  value: string | number | boolean | null
): string {
  if (typeof value === "string") {
    return value.trim()
  } else if(typeof value === "number"){
    return value.toFixed(2)
  } else if(typeof value === "boolean"){
    if (value === true) {
        return "Включено"
    } else{
        return "Выключено"
    }
  }
  else {
    return "Нет данных"
  }
}
type EmailMessage = {
  email: string;
  subject: string;
};

type SmsMessage = {
  phone: string;
  text: string;
};

type PushMessage = {
  deviceId: string;
  title: string;
};

type Message = EmailMessage | SmsMessage | PushMessage

function formatMessage(message: Message): string {
  if("subject" in message) {
    return `Email для ${message.email} : ${message.subject}`
  } else if(`text` in message) {
    return `SMS на ${message.phone} : ${message.text}`
  } else {
    return `PUSH ${message.deviceId} : ${message.title}`
  }
}
function formatDate(value: Date | string): string {
  const date = typeof value === 'string' ? new Date(value) : value;

  if (Number.isNaN(date.getTime())) {
    return 'Некорректная дата'
  }

  return date.toISOString().slice(0, 10)
}
function calculateSum(values: number | number[]): number {
  if (Array.isArray(values)) {
    return values.reduce((val, values) => val + values, 0)
  } else {
    return values
  }
}
function countItems(values: number | number[]): number {
  if (Array.isArray(values)) {
    return values.length
  } else {
    return 1
  }
}
function getValue(data: unknown): string {
  if (typeof data === 'object' && data !== null && ("name" in data) && typeof data.name === "string") {
    return data.name.toUpperCase()
  }
  return "Некорректные данные"
}
function isPositiveNumber(value: unknown): value is number {
    if (typeof value === 'number' && Number.isFinite(value) && value > 0) {
        console.log(`true`)
        return true
    }
    console.log(`false`)
    return false
} 
function doublePositive(value: unknown): number | null{
 if (isPositiveNumber(value) === true) {
    return value * 2
 }
 return null
}
function isUser(value: unknown): value is User {
  if (typeof value !== `object` || value === null){
    return false
  }
   else if (!(`name` in value) || typeof value.name !== `string` || value.name.trim().length === 0){
    return false
  }
   else if (!(`id` in value) || typeof value.id !== `number` || !(Number.isInteger(value.id)) ){
    return false
  }
  else if (!(`role` in value) || (value.role !== "admin" && value.role !== "user")) {
    return false
  }
   else if  (
    "avatarUrl" in value && value.avatarUrl !== undefined && typeof value.avatarUrl !== "string") {
    return false;
  } 
  return true
}
const apiUsers: unknown[] = [
  { id: 1, name: "Alex", role: "admin" },
  { id: "2", name: "Maria", role: "user" },
  { id: 3, name: "", role: "user" },
  { id: 4, name: "Ivan", role: "manager" },
  { id: 5, name: "Kate", role: "user", avatarUrl: "https://t2.genius.com/unsafe/344x344/https%3A%2F%2Fimages.genius.com%2Fc6b17d16fc8429d5011db5ca254c51da.1000x1000x1.png" },
  null,
  123
];

for (const item of apiUsers) {
  console.log(isUser(item));
}

function getValidUsers(data: unknown): User[] {
  if (!(Array.isArray(data))) {
  return []
 }
  let newData = data.filter(isUser)
 return newData
}
const defaultAvatar = `https://media.istockphoto.com/id/2231716504/ru/%D0%B2%D0%B5%D0%BA%D1%82%D0%BE%D1%80%D0%BD%D0%B0%D1%8F/%D0%BF%D1%80%D0%BE%D1%84%D0%B8%D0%BB%D1%8C-%D0%BF%D0%BE%D0%BB%D1%8C%D0%B7%D0%BE%D0%B2%D0%B0%D1%82%D0%B5%D0%BB%D1%8F-%D0%B8%D0%BA%D0%BE%D0%BD%D0%BA%D0%B0-%D0%B2%D0%B5%D0%BA%D1%82%D0%BE%D1%80%D0%BD%D1%8B%D0%B9-%D0%B0%D0%B2%D0%B0%D1%82%D0%B0%D1%80-%D0%B8%D0%BB%D0%B8-%D0%B8%D0%BA%D0%BE%D0%BD%D0%BA%D0%B0-%D0%BF%D1%80%D0%BE%D1%84%D0%B8%D0%BB%D1%8C-%D1%87%D0%B5%D0%BB%D0%BE%D0%B2%D0%B5%D0%BA%D0%B0.jpg?s=612x612&w=0&k=20&c=CFtr5Yj8PbDWxSNH8epORPwPiet-fUbArDj63mBxupM=`
function isTask(value: unknown): value is Task {
  if (typeof value !== `object` || value === null){
    return false
  }
   else if (!(`title` in value) || typeof value.title !== `string` || value.title.trim().length === 0){
    return false
  }
   else if (!(`id` in value) || typeof value.id !== `number` || !(Number.isInteger(value.id)) ){
    return false
  }
  else if (!(`status` in value) || (value.status !== "todo" && value.status !== "in_progress" && value.status !== "done")) {
    return false
  }
   else if  (
  "assigneeId" in value && value.assigneeId !== undefined &&(typeof value.assigneeId !== "number" || !Number.isInteger(value.assigneeId) || value.assigneeId <= 0)) {
    return false;
  } 
  return true
}

function parseTasks(data: unknown): Task[] {
  if (!(Array.isArray(data))) {
  return []
 }
  let newData = data.filter(isTask)
 return newData
}

const response: unknown = [
  { id: 1, title: "Создать сайт", status: "done" },
  { id: "2", title: "Создать API", status: "todo" },
  { id: 3, title: "Тестирование", status: "in_progress" },
  { id: 4, title: "", status: "done" },
  { id: 5, title: "Дизайн", status: "finished" }
];

const validTasks = parseTasks(response);

console.log(validTasks.length); // 2
console.log(validTasks[0].title); // "Создать сайт"

return(
        <div style={{backgroundColor: 'salmon', borderRadius:`40px`, width:'fit-content', padding: '18px'}}>
            <h1>{describeTeamLead(TeamLead1)}</h1>
            <h1>{describeTeamLead(TeamLead2)}</h1>
            {/* <h1>{describeTeamLead(OneOf)}</h1> */}
            <div>
                <h1>{Product1.title}</h1>
                <h2>{Product1.description}</h2>
                <div><h2>Полная стоимость:{Product1.price}₽</h2>
                <span>Цена с учётом скидки: {showFinalPrice(Product1)}₽</span></div>
            </div>
            <br />
            <div>
                <h1>{Product2.title}</h1>
                <div>
                <h2>Полная стоимость:{Product2.price}₽</h2>
                {showFinalPrice(Product2) !== Product2.price && (
                    <span>{showFinalPrice(Product2)}</span>
                )}
                </div>
            </div>
            <br />
            <div>
                <h3>{formatInput("  hello  ")}</h3>
                <h3>{formatInput(12.5)}</h3>
                <h3>{formatInput(true)}</h3>
                <h3>{formatInput(false)}</h3>
                <h3>{formatInput(null)}</h3>
            </div>
            <br />
            <div>
                <h3>{formatMessage({ email: "user@mail.com", subject: "Регистрация"})}</h3>
                <h3>{formatMessage({ phone: "+79990000000", text: "Ваш код 1234"})}</h3>
                <h3>{formatMessage({ deviceId: "abc123", title: "Новая задача"})}</h3>
            </div>
            <div>
                <h3>{formatDate(new Date("2026-11-20"))}</h3>
                <h3>{formatDate("2026-05-10")}</h3>
                <h3>{formatDate("invalid")}</h3>
            </div>
            <div>
                <span>
                    Проверка функции calculateSum:
                    <h3>{calculateSum(10)}</h3>
                    <h3>{calculateSum([1, 2, 3])}</h3>
                    <h3>{calculateSum([])}</h3>
                    <h3>{calculateSum([10, -5, 2])}</h3>
                </span>
                <span>
                    Проверка функции countItems:
                    <h3>{countItems(10)}</h3>
                    <h3>{countItems([1, 2, 3])}</h3>
                    <h3>{countItems([])}</h3>
                    <h3>{countItems([10, -5, 2])}</h3>
                </span>
            </div>
            <div>
                <h3>{getValue({ name: "Алексей" })}</h3>
                <h3>{getValue({ name: 123 } )}</h3>
                <h3>{getValue(null)}</h3>
                <h3>{getValue(`Алексей`)}</h3>
            </div>
            <div>
                <h5>{isPositiveNumber(10)}Умноженное значение:{doublePositive(10)}</h5>
                <h5>{isPositiveNumber(0.5)}Умноженное значение:{doublePositive(0.5)}</h5>
                <h5>{isPositiveNumber(0)}{doublePositive(0)}</h5>
                <h5>{isPositiveNumber(-10)}{doublePositive(-10)}</h5>
                <h5>{isPositiveNumber(`10`)}{doublePositive(`10`)}</h5>
                <h5>{isPositiveNumber(null)}{doublePositive(null)}</h5>
                <h5>{isPositiveNumber(Infinity)}{doublePositive(Infinity)}</h5>
                <h5>{isPositiveNumber(NaN)}{doublePositive(NaN)}</h5>
            </div>
            <div>
              {getValidUsers(apiUsers).map((user) => (
                <h3 key={user.id}>
                  {user.name} — {user.role} <img src={user.avatarUrl || defaultAvatar} alt= "No Image"
                   style={{ width: "60px", height: "60px", objectFit: "cover" , borderRadius: "20px"}}/>
                </h3>
              ))}
            </div>
        </div>
    )
}