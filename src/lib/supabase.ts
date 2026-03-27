import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xmdnweqaoxpdqjkqwuno.supabase.co';
const supabaseKey = 'sb_publishable_oq7ImQiaq_SV6lyHgyP1vw_uzaeJ1ix';

export const supabase = createClient(supabaseUrl, supabaseKey);
