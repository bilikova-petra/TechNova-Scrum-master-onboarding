import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://jweolrwoddangtntxkot.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp3ZW9scndvZGRhbmd0bnR4a290Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcxMjk0MTksImV4cCI6MjA5MjcwNTQxOX0.U7I8v8mpRyvq5FkRIjIcZM4OEX9jKsUPUyC_ZdQYUTc';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
