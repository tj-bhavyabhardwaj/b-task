import "dotenv/config"
import express from "express"
import AppDataSource from "./data-source"
import { errorHandler } from "./middleware/error-handler"
import userRouter from "./modules/users/user.routes"
import taskRouter from "./modules/tasks/task.routes"

const app = express()
app.use(express.json())

app.get("/health", (_request, response) => {
    response.json({ status: "ok" })
})

app.use(errorHandler)

app.use("/users", userRouter)
app.use("/tasks", taskRouter)


async function start() {
    try {
        await AppDataSource.initialize()
        console.log("Data Source has been initialized!")

        const port = Number(process.env.PORT || 3000)
        app.listen(port, () => {
            console.log(`Server listening on port ${port}`)
        })
    } catch (error) {
        console.error("Error during Data Source initialization", error)
        process.exitCode = 1
    }
}

start()
