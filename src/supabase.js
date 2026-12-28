import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://dloaopcjsvulstmomllz.supabase.co';
const supabaseAnonKey = 'sb_publishable_HkYXIcRwMN45UGP8ZEzauQ_BNFHaHXJ';

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
