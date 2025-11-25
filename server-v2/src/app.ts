import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import authRoutes from './routes/auth.routes';
import { errorHandler } from './middleware/error.middleware';

export const createApp=()=>{
  const app=express();
  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  app.get('/health',(req,res)=>res.json({status:'ok'}));
  app.use('/api/auth',authRoutes);

  app.use(errorHandler);
  return app;
};
