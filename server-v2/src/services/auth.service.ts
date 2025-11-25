import { supabase, supabaseAdmin } from '../config/supabase';

export class AuthService {
  async requestOtp(email:string){
    const { data, error } = await supabase.auth.signInWithOtp({ email, options:{ emailRedirectTo: undefined }});
    if(error) throw error;
    return data;
  }

  async verifyOtp(email:string,token:string){
    const { data, error } = await supabase.auth.verifyOtp({ type:'email', email, token });
    if(error) throw error;
    return data;
  }

  async refreshToken(refresh_token:string){
    const { data, error } = await supabase.auth.refreshSession({ refresh_token });
    if(error) throw error;
    return data;
  }
}
