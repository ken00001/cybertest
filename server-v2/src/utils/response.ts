import { Response } from 'express';

export const ok = (res:Response,data:any,msg='Success',code=200)=>res.status(code).json({success:true,msg,data});
export const fail = (res:Response,msg='Error',code=400,errors?:any)=>res.status(code).json({success:false,msg,errors});
