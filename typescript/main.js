function getField(user, field) {
    return user["name"]
}

const user = {
    id: 1,
    name: "Grisha",
    role: "admin"
}

console.log(user.name)
console.log(user["name"])

getField(user, "id")