
import { supabase } from './supabase';

export const login = (email,pw)=>supabase.auth.signInWithPassword({email,password:pw});
export const signup = (email,pw)=>supabase.auth.signUp({email,password:pw});
export const logout = ()=>supabase.auth.signOut();

export const signInWithOtp = async (email, shouldCreateUser = true) =>
  supabase.auth.signInWithOtp({
    email,
    options: {
      // set this to false if you do not want the user to be automatically signed up
      shouldCreateUser,
    },
  });

export const verifyOtp = async (email, token, type = 'email') =>
  supabase.auth.verifyOtp({
    email,
    token,
    type,
  });
