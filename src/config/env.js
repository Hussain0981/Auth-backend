import dotenv from 'dotenv';
dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });


export const ENV = {
    PORT: process.env.PORT,
    DATABASE_URI: process.env.DATABASE_URI,
    SECRET_CODE: process.env.SECRET_CODE
}