import dotenv from 'dotenv';
dotenv.config();
import { createApp } from './app';

const app=createApp();
app.listen(process.env.PORT||3000,()=>console.log('Server running'));
