import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';

const r = Router();
const c = new AuthController();

r.post('/request-otp', c.requestOtp);
r.post('/verify-otp', c.verifyOtp);
r.post('/refresh', c.refresh);

export default r;
