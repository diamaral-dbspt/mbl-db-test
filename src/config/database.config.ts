import sql from 'mssql';
import dotenv from 'dotenv';

dotenv.config();

export const databases: Record<string, sql.config> = {

    portal: {
        server: process.env.DB_SERVER!,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,

        connectionTimeout: Number(process.env.DB_CONNECTION_TIMEOUT ?? 30000),
        requestTimeout: Number(process.env.DB_REQUEST_TIMEOUT ?? 60000),

        options: {
            encrypt: true,
            trustServerCertificate: true,
            enableArithAbort: true
        }
    },

    tois: {
        server: process.env.DB_SERVER_TOIS!,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER_TOIS,
        password: process.env.DB_PASSWORD_TOIS,
        database: process.env.DB_NAME_TOIS,

        connectionTimeout: Number(process.env.DB_CONNECTION_TIMEOUT ?? 30000),
        requestTimeout: Number(process.env.DB_REQUEST_TIMEOUT ?? 60000),

        options: {
            encrypt: true,
            trustServerCertificate: true,
            enableArithAbort: true
        }
    },

    stage: {
        server: process.env.DB_SERVER!,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME_STAGE,

        connectionTimeout: Number(process.env.DB_CONNECTION_TIMEOUT ?? 30000),
        requestTimeout: Number(process.env.DB_REQUEST_TIMEOUT ?? 60000),

        options: {
            encrypt: true,
            trustServerCertificate: true,
            enableArithAbort: true
        }
    }
}