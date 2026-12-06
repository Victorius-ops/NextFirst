import PersonTS from "./TSTrain2";
import PersonalTS from "./TSTrain3";

export default function UserRole() {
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
];

type AdminUser = User &{
  permissions:string[];
  lastLogin:Date;
  department?: string
}
function printAdminInfo(admin: AdminUser): string {
  return `Имя:${admin.name}, разрешений: ${admin.permissions.length} `
}

const currentUser: User = {
  id: 10,
  name: "Михаил",
  role: "user"
};
const currentAdmin: AdminUser = {
  id:12,
  name: "Алексей",
  role:`admin`,
  lastLogin: new Date(),
  permissions: [`Делать дела`,`Работать работу`,`Жить жизнь`]
}
currentUser.role = "admin";
const UpdUser = {...currentUser, id: 25, avatarUrl:"https://statcore.hitmcdn.com/covers/a/de1/937/665935.jpg?v=2"}

console.log(currentUser.avatarUrl?.toUpperCase() ?? "Аватар не установлен");


return(
    <main style={{display:'flex', flexDirection:'column', alignItems:'center'}}>
      <div>
        <h1>{currentUser.name}</h1>
        <h2>{currentUser.role}</h2>
        <img src={currentUser?.avatarUrl} alt="Аватар не установлен" />
      </div>
      <div>
        <h1>{UpdUser.name}</h1>
        <h2>{UpdUser.role}</h2>
        <img style={{ objectFit: "cover" , borderRadius: "40px"}} src={UpdUser?.avatarUrl} alt="Аватар не установлен" />
      </div>
      <div>
        <h1>{printAdminInfo(currentAdmin)}</h1>
      </div>
      <PersonTS/>
      <PersonalTS />
    </main>
)}