import colors from "colors"
import app from "./app/app.afterware.js"
import connectToMongoDB from "./db/mongodb.js"
import env from "./config/env.js"

await connectToMongoDB(env.db_uri)

app.listen(env.port || 3000, () => console.log(`App is Running on Port ${env.port || 3000}.`.blue))