import { useEffect, useState } from 'react';
import { useDataReady, type DataKey } from './useData';

const ALL_KEYS: DataKey[] = ['persons', 'debts', 'payments', 'settings'];

/**
 * Mengembalikan true selama skeleton harus tampil.
 *
 * Skeleton hanya tampil selama data belum termuat dari Supabase.
 * Data yang sudah ada di cache langsung ditampilkan tanpa jeda.
 *
 * `minMs` = jeda minimum buatan supaya skeleton tidak berkedip.
 * Default 0 (tanpa jeda) karena jeda ini menambah waktu tunggu di SETIAP pindah halaman.
 * Kalau mau efek skeleton terlihat, isi mis. 150–200.
 */
export function usePageLoading(keys: DataKey[] = ALL_KEYS, minMs = 0): boolean {
  const ready = useDataReady(keys);
  const [minPassed, setMinPassed] = useState(minMs <= 0);

  useEffect(() => {
    if (minMs <= 0) return;
    const t = setTimeout(() => setMinPassed(true), minMs);
    return () => clearTimeout(t);
  }, [minMs]);

  return !(ready && minPassed);
}