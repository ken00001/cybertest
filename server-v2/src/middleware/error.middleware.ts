import { Request, Response, NextFunction } from 'express';
import { fail } from '../utils/response';

export const errorHandler=(err:any,req:Request,res:Response,next:NextFunction)=>{
  console.error(err);
  fail(res, err.message || 'Server Error', err.status || 500);
};
