'use server'

import { supabase } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'

export async function addTransaction(formData: FormData) {
  const amount = formData.get('amount')
  const categoryId = formData.get('categoryId')
  const notes = formData.get('notes')

  const { data, error } = await supabase
    .from('transactions')
    .insert([
      { 
        amount: Number(amount), 
        category_id: categoryId, 
        notes: notes || 'Beli Kopi',
        transaction_date: new Date().toISOString().split('T')[0]
      }
    ])

  if (error) {
    console.error('Error insert:', error)
    return { success: false }
  }

  // Refresh data di halaman tanpa reload page
  revalidatePath('/dashboard')
  return { success: true }
}
