import type { Debt, Payment, DebtStatus } from '../types';

// ─── Cache total pembayaran per hutang ───
// Sebelumnya setiap getRemainingDebt() memfilter SELURUH payments (D × P).
// Sekarang total dihitung sekali per array payments, lalu dicari lewat Map (O(1)).
// WeakMap dikunci dengan referensi array: begitu data payments berubah (array baru),
// cache lama otomatis dibuang. Tanda tangan fungsi tidak berubah, jadi pemanggil tidak perlu diubah.
const paidCache = new WeakMap<Payment[], Map<string, number>>();

function paidByDebt(payments: Payment[]): Map<string, number> {
  let map = paidCache.get(payments);
  if (!map) {
    map = new Map();
    for (const p of payments) {
      map.set(p.debtId, (map.get(p.debtId) ?? 0) + p.amount);
    }
    paidCache.set(payments, map);
  }
  return map;
}

export function getTotalPaid(debtId: string, payments: Payment[]): number {
  return paidByDebt(payments).get(debtId) ?? 0;
}

export function getRemainingDebt(debt: Debt, payments: Payment[]): number {
  if (debt.status === 'CANCELLED') return 0;
  const paid = getTotalPaid(debt.id, payments);
  return Math.max(0, debt.amount - paid);
}

export function computeDebtStatus(debt: Debt, payments: Payment[]): DebtStatus {
  if (debt.status === 'CANCELLED') return 'CANCELLED';
  const paid = getTotalPaid(debt.id, payments);
  if (paid <= 0) return 'ACTIVE';
  if (paid >= debt.amount) return 'PAID';
  return 'PARTIAL';
}

/** Total yang harus dibayar oleh `personId` (sebagai debtor) ke orang lain */
export function getTotalDebt(personId: string, debts: Debt[], payments: Payment[]): number {
  let total = 0;
  for (const d of debts) {
    if (d.debtorId === personId && d.status !== 'CANCELLED') total += getRemainingDebt(d, payments);
  }
  return total;
}

/** Total yang harus diterima oleh `personId` (sebagai creditor) dari orang lain */
export function getTotalReceivable(personId: string, debts: Debt[], payments: Payment[]): number {
  let total = 0;
  for (const d of debts) {
    if (d.creditorId === personId && d.status !== 'CANCELLED') total += getRemainingDebt(d, payments);
  }
  return total;
}

/** Posisi hutang antara `personId` dan `otherId` (dua arah) */
export function getPersonBalance(
  personId: string,
  otherId: string,
  debts: Debt[],
  payments: Payment[]
): { iOwe: number; owedToMe: number } {
  let iOwe = 0;
  let owedToMe = 0;
  for (const d of debts) {
    if (d.status === 'CANCELLED') continue;
    if (d.debtorId === personId && d.creditorId === otherId) iOwe += getRemainingDebt(d, payments);
    else if (d.debtorId === otherId && d.creditorId === personId) owedToMe += getRemainingDebt(d, payments);
  }
  return { iOwe, owedToMe };
}

/**
 * Kliring/netting hutang dua arah antara dua orang.
 * Contoh: A → B Rp10.000 dan B → A Rp5.000, maka net-nya A → B Rp5.000.
 */
export function getNetBalance(
  personId: string,
  otherId: string,
  debts: Debt[],
  payments: Payment[]
): { amount: number; direction: 'I_OWE' | 'OWED_TO_ME' | 'SETTLED' } {
  const { iOwe, owedToMe } = getPersonBalance(personId, otherId, debts, payments);
  const diff = iOwe - owedToMe;
  if (diff === 0) return { amount: 0, direction: 'SETTLED' };
  return diff > 0 ? { amount: diff, direction: 'I_OWE' } : { amount: -diff, direction: 'OWED_TO_ME' };
}

/**
 * Net balance `personId` terhadap SEMUA orang lain sekaligus (satu putaran di atas data).
 * Dipakai daftar Orang; menggantikan getNetBalance() yang dipanggil per orang (orang × hutang).
 * Orang yang tidak punya hutang dengan `personId` tidak ada di Map (anggap SETTLED).
 */
export function getNetBalanceMap(
  personId: string,
  debts: Debt[],
  payments: Payment[]
): Map<string, { amount: number; direction: 'I_OWE' | 'OWED_TO_ME' | 'SETTLED' }> {
  const raw = new Map<string, { iOwe: number; owedToMe: number }>();
  const slot = (id: string) => {
    let s = raw.get(id);
    if (!s) {
      s = { iOwe: 0, owedToMe: 0 };
      raw.set(id, s);
    }
    return s;
  };

  for (const d of debts) {
    if (d.status === 'CANCELLED') continue;
    if (d.debtorId === personId && d.creditorId !== personId) {
      slot(d.creditorId).iOwe += getRemainingDebt(d, payments);
    } else if (d.creditorId === personId && d.debtorId !== personId) {
      slot(d.debtorId).owedToMe += getRemainingDebt(d, payments);
    }
  }

  const result = new Map<string, { amount: number; direction: 'I_OWE' | 'OWED_TO_ME' | 'SETTLED' }>();
  for (const [id, { iOwe, owedToMe }] of raw) {
    const diff = iOwe - owedToMe;
    if (diff === 0) result.set(id, { amount: 0, direction: 'SETTLED' });
    else if (diff > 0) result.set(id, { amount: diff, direction: 'I_OWE' });
    else result.set(id, { amount: -diff, direction: 'OWED_TO_ME' });
  }
  return result;
}

// Agregasi per pasangan orang (urutan id dinormalisasi supaya A|B dan B|A jadi satu)
function buildPairMap(debts: Debt[], payments: Payment[]) {
  const map = new Map<string, { a: string; b: string; aToB: number; bToA: number }>();

  for (const debt of debts) {
    if (debt.status === 'CANCELLED') continue;
    const remaining = getRemainingDebt(debt, payments);
    if (remaining <= 0) continue;

    const [a, b] = [debt.debtorId, debt.creditorId].sort();
    const key = `${a}|${b}`;
    let entry = map.get(key);
    if (!entry) {
      entry = { a, b, aToB: 0, bToA: 0 };
      map.set(key, entry);
    }
    if (debt.debtorId === a) entry.aToB += remaining;
    else entry.bToA += remaining;
  }

  return map;
}

/**
 * Ringkasan net per pasangan orang di seluruh data hutang (bukan relatif ke "Saya").
 * Kalau A→B Rp10.000 dan B→A Rp5.000, hasilnya satu entri: A tetap berhutang Rp5.000 ke B.
 * Pasangan yang sudah saling menutup (net = 0) ditandai settled.
 */
export function getNetPairs(
  debts: Debt[],
  payments: Payment[]
): { fromId: string; toId: string; amount: number; settled: boolean }[] {
  const result: { fromId: string; toId: string; amount: number; settled: boolean }[] = [];
  for (const { a, b, aToB, bToA } of buildPairMap(debts, payments).values()) {
    // Hanya pasangan yang benar-benar saling berhutang (dua arah)
    if (aToB === 0 || bToA === 0) continue;
    const diff = aToB - bToA;
    if (diff === 0) result.push({ fromId: a, toId: b, amount: 0, settled: true });
    else if (diff > 0) result.push({ fromId: a, toId: b, amount: diff, settled: false });
    else result.push({ fromId: b, toId: a, amount: -diff, settled: false });
  }
  return result;
}

/**
 * Total hutang & piutang "Saya" yang SUDAH dinetting per pasangan orang.
 * Satu putaran di atas data (sebelumnya: orang × hutang).
 */
export function getNetTotals(
  personId: string,
  otherPersonIds: string[],
  debts: Debt[],
  payments: Payment[]
): { totalDebt: number; totalReceivable: number } {
  const others = new Set(otherPersonIds);
  others.delete(personId);

  const perOther = new Map<string, { iOwe: number; owedToMe: number }>();
  const slot = (id: string) => {
    let s = perOther.get(id);
    if (!s) {
      s = { iOwe: 0, owedToMe: 0 };
      perOther.set(id, s);
    }
    return s;
  };

  for (const d of debts) {
    if (d.status === 'CANCELLED') continue;
    if (d.debtorId === personId && others.has(d.creditorId)) {
      slot(d.creditorId).iOwe += getRemainingDebt(d, payments);
    } else if (d.creditorId === personId && others.has(d.debtorId)) {
      slot(d.debtorId).owedToMe += getRemainingDebt(d, payments);
    }
  }

  let totalDebt = 0;
  let totalReceivable = 0;
  for (const { iOwe, owedToMe } of perOther.values()) {
    const diff = iOwe - owedToMe;
    if (diff > 0) totalDebt += diff;
    else if (diff < 0) totalReceivable += -diff;
  }
  return { totalDebt, totalReceivable };
}

/**
 * Satu edge net per pasangan orang untuk seluruh data hutang (dipakai untuk visualisasi Jaringan).
 * Pasangan yang net-nya nol tidak dimasukkan.
 */
export function getNetEdges(debts: Debt[], payments: Payment[]): { fromId: string; toId: string; amount: number }[] {
  const result: { fromId: string; toId: string; amount: number }[] = [];
  for (const { a, b, aToB, bToA } of buildPairMap(debts, payments).values()) {
    const diff = aToB - bToA;
    if (diff === 0) continue;
    if (diff > 0) result.push({ fromId: a, toId: b, amount: diff });
    else result.push({ fromId: b, toId: a, amount: -diff });
  }
  return result;
}

export function getActiveDebtsCount(debts: Debt[]): number {
  let count = 0;
  for (const d of debts) if (d.status === 'ACTIVE' || d.status === 'PARTIAL') count++;
  return count;
}

export function getNearestDueDate(debts: Debt[]): Debt | null {
  let nearest: Debt | null = null;
  let nearestTime = Infinity;
  for (const d of debts) {
    if (!d.dueDate || (d.status !== 'ACTIVE' && d.status !== 'PARTIAL')) continue;
    const t = new Date(d.dueDate).getTime();
    if (t < nearestTime) {
      nearestTime = t;
      nearest = d;
    }
  }
  return nearest;
}