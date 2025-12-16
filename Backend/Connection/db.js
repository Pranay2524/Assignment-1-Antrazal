/*
*******************************************************************************************************
*   @Parent Class Name  :   Database Configuration
*   @Class Name         :   MySQLConnectionPool
*   @Author             :   <Pranay Saxena>(pranay.saxena@antrazal.com)
*   @Company            :   Antrazal
*   @Date               :   16-12-2025
*   @Description        :   Creates and exports a MySQL connection pool using
*                           environment variables for secure and scalable
*                           database access.
*******************************************************************************************************
*/

import mysql2 from "mysql2"
import dotenv from "dotenv"
dotenv.config();

const pool = mysql2.createPool({
    host: process.env.MYSQL_HOST,
    user: process.env.MYSQL_USER,
    password: process.env.MYSQL_PASSWORD,
    database: process.env.MYSQL_DATABASE,
    port: process.env.MYSQL_PORT,
    waitForConnections:true,
    connectionLimit: 10,
    queueLimit: 0,
})

export default pool.promise();