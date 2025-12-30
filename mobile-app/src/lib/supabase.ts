import { createClient } from '@supabase/supabase-js';
import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://jzndhrufcfzqzzyxdpez.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp6bmRocnVmY2Z6cXp6eXhkcGV6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYzNDk3MjEsImV4cCI6MjA4MTkyNTcyMX0.eXmMbQkP9yYSbkjYGTSjKWrnEjPBWEtWOu-lUeowaaA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});