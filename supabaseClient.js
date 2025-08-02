// src/supabaseClient.js
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://hhdzwyekbpknvhumrafs.supabase.co'; // replace
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhoZHp3eWVrYnBrbnZodW1yYWZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM5Nzk5MzEsImV4cCI6MjA2OTU1NTkzMX0.7V7uo-Ygxk9YlIr10IH8UmA59NZYyVmRS93CWDLjnMs'; // replace

export const supabase = createClient(supabaseUrl, supabaseKey);
