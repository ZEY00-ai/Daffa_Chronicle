import { supabase } from '../../../lib/supabaseClient'

export async function fetchChronicleMonths() {
  const { data, error } = await supabase
    .from('chronicle_months')
    .select('year, month, era, title, summary, category')
    .order('year')
    .order('month')

  if (error) throw error
  return data
}