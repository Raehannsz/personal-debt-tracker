import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react';
import { supabase } from '../lib/supabase';
import type { Person, Debt, Payment, Settings } from '../types';

// ─── Status "data sudah termuat" (dipakai untuk skeleton loading) ───
export type DataKey = 'persons' | 'debts' | 'payments' | 'settings';

const loadedKeys = new Set<DataKey>();
const loadListeners = new Set<() => void>();

function markLoaded(key: DataKey) {
  if (loadedKeys.has(key)) return;
  loadedKeys.add(key);
  loadListeners.forEach((l) => l());
}

function subscribeLoaded(listener: () => void) {
  loadListeners.add(listener);
  return () => {
    loadListeners.delete(listener);
  };
}

/**
 * true jika SEMUA key yang diminta sudah pernah berhasil dimuat dari Supabase.
 * Setelah pertama kali termuat, nilainya tetap true (data ada di cache),
 * jadi pindah halaman tidak memunculkan skeleton lagi.
 */
export function useDataReady(keys: DataKey[]): boolean {
  return useSyncExternalStore(subscribeLoaded, () =>
    keys.every((k) => loadedKeys.has(k))
  );
}

// ─── Store bersama per tabel ───
// Satu fetch + satu channel realtime per tabel untuk SELURUH aplikasi.
// Event realtime langsung diterapkan ke cache (tanpa fetch ulang seluruh tabel).

type Table = 'persons' | 'debts' | 'payments';
type Row = { id: string };

const EMPTY: Row[] = [];
const tableState = new Map<Table, Row[]>();
const tableListeners = new Map<Table, Set<() => void>>();
const tableStarted = new Set<Table>();

function emitTable(table: Table) {
  tableListeners.get(table)?.forEach((l) => l());
}

async function fetchTable(table: Table) {
  const { data, error } = await supabase.from(table).select('*');

  if (error) {
    console.error(`Gagal memuat ${table}:`, error);
    markLoaded(table); // jangan biarkan skeleton menggantung selamanya
    return;
  }

  tableState.set(table, (data ?? []) as Row[]);
  markLoaded(table);
  emitTable(table);
}

function applyChange(
  table: Table,
  payload: { eventType: string; new: unknown; old: unknown }
) {
  const rows = tableState.get(table) ?? EMPTY;

  if (payload.eventType === 'DELETE') {
    const id = (payload.old as { id?: string } | null)?.id;
    if (!id) {
      void fetchTable(table);
      return;
    }
    tableState.set(
      table,
      rows.filter((r) => r.id !== id)
    );
  } else {
    const row = payload.new as Row | null;
    if (!row?.id) {
      void fetchTable(table);
      return;
    }
    const next = rows.slice();
    const index = next.findIndex((r) => r.id === row.id);
    if (index >= 0) next[index] = row;
    else next.push(row);
    tableState.set(table, next);
  }

  emitTable(table);
}

function ensureTableSync(table: Table) {
  if (tableStarted.has(table)) return;
  tableStarted.add(table);

  void fetchTable(table);

  let subscribedOnce = false;

  // PENTING: .on() SEBELUM .subscribe()
  supabase
    .channel(`realtime-${table}-shared`)
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table },
      (payload) => applyChange(table, payload)
    )
    .subscribe((status, error) => {
      if (status === 'SUBSCRIBED') {
        // Setelah tersambung ulang, ambil ulang data supaya tidak ada event yang terlewat
        if (subscribedOnce) void fetchTable(table);
        subscribedOnce = true;
      }
      if (error || status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error(`Realtime subscription error: ${table}`, status, error);
      }
    });

  // Cadangan: koneksi realtime sering putus saat tab/HP tidur.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') void fetchTable(table);
  });
}

function useCollectionData<T>(table: Table): T[] {
  useEffect(() => {
    ensureTableSync(table);
  }, [table]);

  const subscribe = useCallback(
    (listener: () => void) => {
      let set = tableListeners.get(table);
      if (!set) {
        set = new Set();
        tableListeners.set(table, set);
      }
      set.add(listener);
      return () => {
        set!.delete(listener);
      };
    },
    [table]
  );

  const getSnapshot = useCallback(
    () => (tableState.get(table) ?? EMPTY) as unknown as T[],
    [table]
  );

  return useSyncExternalStore(subscribe, getSnapshot);
}

// ─── Hook publik (hasil filter/sort di-memoize agar referensinya stabil) ───

export function usePersons(includeDeleted = false): Person[] {
  const persons = useCollectionData<Person>('persons');
  return useMemo(() => {
    const filtered = includeDeleted ? persons : persons.filter((p) => !p.deletedAt);
    return filtered.slice().sort((a, b) => a.name.localeCompare(b.name));
  }, [persons, includeDeleted]);
}

export function useDebts(): Debt[] {
  const debts = useCollectionData<Debt>('debts');
  return useMemo(
    () =>
      debts
        .slice()
        .sort(
          (a, b) =>
            new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime()
        ),
    [debts]
  );
}

export function usePayments(): Payment[] {
  return useCollectionData<Payment>('payments');
}

export function usePerson(id: string | undefined): Person | undefined {
  const persons = useCollectionData<Person>('persons');
  return useMemo(
    () => (id ? persons.find((person) => person.id === id) : undefined),
    [persons, id]
  );
}

export function useDebt(id: string | undefined): Debt | undefined {
  const debts = useCollectionData<Debt>('debts');
  return useMemo(
    () => (id ? debts.find((debt) => debt.id === id) : undefined),
    [debts, id]
  );
}

export function usePaymentsForDebt(debtId: string | undefined): Payment[] {
  const allPayments = usePayments();
  return useMemo(() => {
    if (!debtId) return [];
    return allPayments
      .filter((p) => p.debtId === debtId)
      .sort(
        (a, b) => new Date(b.paymentDate).getTime() - new Date(a.paymentDate).getTime()
      );
  }, [allPayments, debtId]);
}

// ─── Settings: SATU store bersama untuk seluruh aplikasi ───

function readInitialSettings(): Settings {
  let cachedTheme: Settings['theme'] = 'light';
  try {
    if (localStorage.getItem('theme') === 'dark') cachedTheme = 'dark';
  } catch {
    // Abaikan
  }
  return { id: 'settings', myPersonId: null, theme: cachedTheme };
}

let settingsState: Settings = readInitialSettings();
const settingsListeners = new Set<() => void>();
let settingsSyncStarted = false;
let lastLocalUpdateAt = 0;

// Abaikan event realtime yang datang tepat setelah perubahan lokal
// (itu gema dari perubahan kita sendiri).
const LOCAL_ECHO_WINDOW_MS = 1500;

function subscribeSettings(listener: () => void) {
  settingsListeners.add(listener);
  return () => {
    settingsListeners.delete(listener);
  };
}

function getSettingsSnapshot() {
  return settingsState;
}

function setSettingsState(next: Settings) {
  settingsState = next;
  settingsListeners.forEach((l) => l());
}

function applyTheme(theme: Settings['theme'] | undefined) {
  if (theme !== 'dark' && theme !== 'light') return;
  try {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('theme', theme);
  } catch {
    // Abaikan
  }
}

async function loadSettings(fromRemoteEvent = false) {
  const { data, error } = await supabase
    .from('app_settings')
    .select('*')
    .eq('id', 'settings')
    .maybeSingle();

  if (error) {
    console.error('Gagal memuat settings:', error);
    markLoaded('settings');
    return;
  }

  markLoaded('settings');
  if (!data) return;

  // Jangan timpa perubahan lokal yang baru saja kita buat
  if (fromRemoteEvent && Date.now() - lastLocalUpdateAt < LOCAL_ECHO_WINDOW_MS) return;

  const next = data as Settings;
  setSettingsState(next);
  applyTheme(next.theme);
}

function ensureSettingsSync() {
  if (settingsSyncStarted) return;
  settingsSyncStarted = true;

  void loadSettings();

  // PENTING: .on() SEBELUM .subscribe()
  supabase
    .channel('realtime-app_settings-shared')
    .on(
      'postgres_changes',
      { event: '*', schema: 'public', table: 'app_settings' },
      () => {
        void loadSettings(true);
      }
    )
    .subscribe((status, error) => {
      if (error || status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
        console.error('Settings subscription error:', status, error);
      }
    });

  const refetchWhenVisible = () => {
    if (document.visibilityState === 'visible') void loadSettings(true);
  };
  document.addEventListener('visibilitychange', refetchWhenVisible);
  window.addEventListener('focus', refetchWhenVisible);
}

function updateSettingsLocal(newSettings: Partial<Settings>) {
  lastLocalUpdateAt = Date.now();
  setSettingsState({ ...settingsState, ...newSettings });
}

export function useSettings() {
  useEffect(() => {
    ensureSettingsSync();
  }, []);

  const settings = useSyncExternalStore(subscribeSettings, getSettingsSnapshot);

  return useMemo(
    () => ({ ...settings, updateSettingsLocal }),
    [settings]
  ) as Settings & { updateSettingsLocal: (s: Partial<Settings>) => void };
}