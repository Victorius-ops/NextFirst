export default function PersonalTS() {

type Role = "user" | "admin";
type TaskStatus = "todo" | "in_progress" | "done";
interface User {
  readonly id: number;
  name: string;
  role: Role;
  avatarUrl?: string;
}
interface Task {
  readonly id: number;
  title: string;
  status: TaskStatus;
  assigneeId?: number;
}
interface LoadingState {
  loading: boolean;
  tasks?: Task[];
  error?: string;
}
type TasksLoadState = 
| {status: `idle`}
| {status: `loading`}
| {status: `success`; tasks: Task[]}
| {status: `error`; message: string}
| { status: "cancelled"; reason: string }
const state: LoadingState = {
  loading: true,
  tasks: [],
  error: "Ошибка сервера"
};

// const invalid1: TasksLoadState = {
//   status: "success"
// }; // Ожидается массив Task

// const invalid2: TasksLoadState = {
//   status: "error",
//   tasks: []
// };// Ключа tasks не существует в типе у статуса error

// const invalid3: TasksLoadState = {
//   status: "loading",
//   message: "Ошибка"
// };// У статуса loading не ожидается дополнительных составляющих

const tasks: Task[] = [
  { id: 1, title: "Создать API", status: "done" },
  { id: 2, title: "Сделать Dashboard", status: "todo" },
  { id: 3, title: "Написать тесты", status: "in_progress" },
  { id: 4, title: "Добавить поиск", status: "done" }
];
function getLoadingMessage(
  state: TasksLoadState
): string {
  switch(state.status) {
    case `idle`:
        return `Ожидание запроса`;
    case `loading`:
        return `Загружаем задачи...`;
    case `success`:
        return `Загружено задач: ${state.tasks.length}` ;
    case `error`:
        return `Ошибка: ${state.message}`;
    case `cancelled` :
        return `Загрузка отменена: ${state.reason}`
    default:
        const impossible: never = state;
            return impossible
  }
}

const  getSuccess = getLoadingMessage({
  status: "success",
  tasks
});
// "Загружено задач: 4"

const getError = getLoadingMessage({
  status: "error",
  message: "Сервер недоступен"
});
// "Ошибка: Сервер недоступен"
const getCanceled = getLoadingMessage({
    status: "cancelled",
    reason: "Пользователь закрыл страницу"
})
type ActivityEvent = 
| {type: "task_created", task: Task}
| {type: "task_completed", taskId: number}
| {type: "user_assigned", taskId: number, user: User}
| {type: "task_deleted", taskId: number}

function formatActivity(
  event: ActivityEvent
): string {
    switch (event.type) {
        case `task_created` :
            return `Создана задача: ${event.task.title}`;
        case `task_completed`:
            return `Задача #${event.taskId} завершена`;
        case `user_assigned` :
            return `${event.user.name} назначена на задачу #${event.taskId}`;
        case `task_deleted` :
            return `Удалена задача #${event.taskId}`
        default :
        const impossible2: never = event;
        return impossible2
    }
}
const users: User[] = [
  { id: 1, name: "Алексей", role: "admin" },
  { id: 2, name: "Мария", role: "user" },
  { id: 3, name: "Иван", role: "user" }
];
const TaskCreate = formatActivity({type: "task_created", task: tasks[0]})
const TaskComplete = formatActivity({type: "task_completed", taskId: 5})
const TaskAsign = formatActivity({type: "user_assigned", taskId: 2, user: users[1]})

    return (
        <div style={{backgroundColor: `darkturquoise`, borderRadius:`40px`, width:'fit-content', padding: '18px'}}>
            <div>
                <h3>{getSuccess}</h3>
                <h3>{getError}</h3>
                <h3>{getCanceled}</h3>
            </div>
            <br />
            <div>
                <h3>{TaskCreate}</h3>
                <h3>{TaskComplete}</h3>
                <h3>{TaskAsign}</h3>
            </div>
        </div>
    )
}