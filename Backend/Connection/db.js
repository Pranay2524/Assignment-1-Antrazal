import mysql from "mysql"
import dotenv from "dotenv"
dotenv.config();

const pool = mysql.createPool({
    host: process.env.host,
    user: process.env.user,
    password: process.env.password,
    database: process.env.database,
    waitForConnections:true,
    connectionLimit: 10,
    queueLimit: 0,
})

export default pool;