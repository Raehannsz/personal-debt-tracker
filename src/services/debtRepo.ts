import { supabase, genId, nowISO } from '../lib/supabase';
import type { Debt, Payment } from '../types';
import { computeDebtStatus } from './debtLogic';

type DebtInput = {
  debtorId: string;
  creditorId: string;
  amount: number;
  description?: string;
  transactionDate: string;
  dueDate?: string | null;
};

export async function getDebt(id: string): Promise<Debt | undefined> {
  const { data, error } = await supabase.from('debts').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return (data ?? undefined) as Debt | undefined;
}

export async function getPaymentsForDebt(debtId: string): Promise<Payment[]> {
  const { data, error } = await supabase.from('payments').select('*').eq('debtId', debtId);
  if (error) throw error;
  return ((data ?? []) as Payment[]).sort(
    (a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime()
  );
}

export async function createDebt(input: DebtInput): Promise<Debt> {
  const now = nowISO();
  const debt: Debt = {
    id: genId(),
    debtorId: input.debtorId,
    creditorId: input.creditorId,
    amount: input.amount,
    description: input.description?.trim() || undefined,
    transactionDate: input.transactionDate,
    dueDate: input.dueDate || null,
    status: 'ACTIVE',
    createdAt: now,
    updatedAt: now,
  };
  const { error } = await supabase.from('debts').insert(debt);
  if (error) throw error;
  return debt;
}

export async function createDebts(input: {
  creditorId: string;
  description?: string;
  transactionDate: string;
  dueDate?: string | null;
  items: { debtorId: string; amount: number }[];
}): Promise<Debt[]> {
  const now = nowISO();
  const groupId = input.items.length > 1 ? genId() : null;
  const debts: Debt[] = input.items.map((it) => ({
    id: genId(),
    debtorId: it.debtorId,
    creditorId: input.creditorId,
    amount: it.amount,
    description: input.description?.trim() || undefined,
    transactionDate: input.transactionDate,
    dueDate: input.dueDate || null,
    status: 'ACTIVE',
    groupId,
    createdAt: now,
    updatedAt: now,
  }));
  const { error } = await supabase.from('debts').insert(debts);
  if (error) throw error;
  return debts;
}

export async function updateDebt(id: string, input: DebtInput): Promise<void> {
  // Dua query ini tidak saling bergantung, jadi dijalankan bersamaan
  const [debt, payments] = await Promise.all([getDebt(id), getPaymentsForDebt(id)]);
  if (!debt) return;

  const merged: Debt = {
    ...debt,
    ...input,
    description: input.description?.trim() || undefined,
    dueDate: input.dueDate || null,
    updatedAt: nowISO(),
  };
  merged.status = computeDebtStatus(merged, payments);

  const { error } = await supabase.from('debts').update(merged).eq('id', id);
  if (error) throw error;
}

export async function cancelDebt(id: string): Promise<void> {
  const { error } = await supabase
    .from('debts')
    .update({ status: 'CANCELLED', updatedAt: nowISO() })
    .eq('id', id);
  if (error) throw error;
}

export async function deleteDebt(id: string): Promise<void> {
  const { error } = await supabase.from('debts').delete().eq('id', id);
  if (error) throw error;
}

export async function addPayment(input: {
  debtId: string;
  amount: number;
  paymentDate: string;
  notes?: string;
}): Promise<Payment> {
  const payment: Payment = {
    id: genId(),
    debtId: input.debtId,
    amount: input.amount,
    paymentDate: input.paymentDate,
    notes: input.notes?.trim() || undefined,
    createdAt: nowISO(),
  };
  const { data, error } = await supabase.rpc('add_payment_and_update_debt', {
    payment_id: payment.id,
    payment_debt_id: payment.debtId,
    payment_amount: payment.amount,
    payment_date: payment.paymentDate,
    payment_notes: payment.notes ?? null,
    payment_created_at: payment.createdAt,
  });
  if (error) throw error;
  return (data ?? payment) as Payment;
}

export async function cancelDebtGroup(groupId: string, creditorId: string): Promise<void> {
  const { error } = await supabase
    .from('debts')
    .update({ status: 'CANCELLED', updatedAt: nowISO() })
    .eq('groupId', groupId)
    .eq('creditorId', creditorId)
    .neq('status', 'PAID');
  if (error) throw error;
}

export async function deleteDebtGroup(groupId: string, creditorId: string): Promise<void> {
  const { error } = await supabase
    .from('debts')
    .delete()
    .eq('groupId', groupId)
    .eq('creditorId', creditorId);
  if (error) throw error;
}

/**
 * Tandai lunas semua hutang aktif antara dua orang.
 * Satu panggilan RPC (butuh migration_performance.sql dijalankan di Supabase).
 * Sebelumnya: ambil seluruh tabel + (query payments + RPC) per hutang, semuanya berurutan.
 */
export async function settleAllBetween(personAId: string, personBId: string): Promise<void> {
  const { error } = await supabase.rpc('settle_all_between', {
    person_a: personAId,
    person_b: personBId,
  });
  if (error) throw error;
}

export async function deleteAllDebts(): Promise<void> {
  const { error } = await supabase.from('debts').delete().neq('id', '');
  if (error) throw error;
}