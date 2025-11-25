
import { supabase } from './supabase';

export const login = (email,pw)=>supabase.auth.signInWithPassword({email,password:pw});
export const signup = (email,pw)=>supabase.auth.signUp({email,password:pw});
export const logout = ()=>supabase.auth.signOut();
