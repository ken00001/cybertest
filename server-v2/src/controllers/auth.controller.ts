import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { ok, fail } from '../utils/response';

const service = new AuthService();

export class AuthController {
  async requestOtp(req:Request,res:Response,next:NextFunction){
    try{
      const { email } = req.body;
      await service.requestOtp(email);
      ok(res,null,'OTP sent to email');
    }catch(e){next(e);}
  }

  async verifyOtp(req:Request,res:Response,next:NextFunction){
    try{
      const { email, otp } = req.body;
      const data = await service.verifyOtp(email,otp);
      ok(res,data,'OTP verified');
    }catch(e){next(e);}
  }

  async refresh(req:Request,res:Response,next:NextFunction){
    try{
      const { refresh_token } = req.body;
      const data = await service.refreshToken(refresh_token);
      ok(res,data,'Token refreshed');
    }catch(e){next(e);}
  }
}
