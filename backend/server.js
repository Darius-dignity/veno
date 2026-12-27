import colors from "colors"
import app from "./app/app.afterware.js"
import connectToMongoDB from "./db/mongodb.js"
import { connectToMySQL, isMysqlUri } from "./db/mysql.js"
import env from "./config/env.js"

if (env.db_type.toLowerCase() === "mysql" || (env.db_type.toLowerCase() === "auto" && isMysqlUri(env.db_uri))) {
    try {
        await connectToMySQL()
    } catch (error) {
        console.error(`Failed Connecting to MySQL! : ${error.message}`.red)
        process.exit(1)
    }
} else {
    await connectToMongoDB(env.db_uri)
}

app.listen(env.port || 3000, () => console.log(`App is Running on Port ${env.port || 3000}.`.blue))
