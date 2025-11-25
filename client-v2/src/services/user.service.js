
import { supabase } from './supabase';
export const getProfile = async ()=> supabase.from('profiles').select('*').single();
