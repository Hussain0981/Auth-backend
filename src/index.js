import express from 'express';
import { ENV } from './config/env.js';
import connectToDataBase from  './config/mongodb.js'
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

import authRouter from './routes/auth.route.js';
import profileRouter from './routes/profile.route.js';

app.use('/api/v1/profile', profileRouter);
app.use('/api/v1/auth', authRouter);

await connectToDataBase();

const port = Number(ENV.PORT) || 3000;
app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
});
