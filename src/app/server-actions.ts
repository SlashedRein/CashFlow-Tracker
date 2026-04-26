'use server'

import { supabase } from '@/lib/supabase'
import { revalidatePath } from 'next/cache'

export async function addTransaction(formData: FormData) {
  const amount = formData.get('amount')
  const categoryId = formData.get('categoryId')
  const notes = formData.get('notes')

  const { error } = await supabase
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
    return { success: false, error: error.message || error.details || error.hint }
  }

  return { success: true }
}

export async function addIncome(formData: FormData) {
  const amount = formData.get('amount')

  let { data: categories } = await supabase
    .from('categories')
    .select('id')
    .eq('is_expense', false)
    .limit(1)

  let categoryId = categories?.[0]?.id

  if (!categoryId) {
    const { data: newCat, error: catError } = await supabase
      .from('categories')
      .insert([{ name: 'Income', icon: '💰', is_expense: false }])
      .select('id')
    
    if (catError) {
      console.error('Error create category:', catError)
      return { success: false, error: catError.message }
    }
    categoryId = newCat?.[0]?.id
  }

  if (!categoryId) return { success: false, error: 'Kategori tidak ditemukan dan tidak bisa dibuat' }

  const { error } = await supabase
    .from('transactions')
    .insert([
      { 
        amount: Number(amount), 
        category_id: categoryId, 
        notes: 'Pemasukan Bulanan',
        transaction_date: new Date().toISOString().split('T')[0]
      }
    ])

  if (error) {
    console.error('Error insert income:', error)
    return { success: false, error: error.message || error.details || error.hint }
  }

  return { success: true }
}
