import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import type { Debt, Transaction } from '../types'

const DB_NAME = 'moneyflow-db'
const DB_VERSION = 1

interface MoneyflowSchema extends DBSchema {
  transactions: {
    key: string
    value: Transaction
    indexes: { 'by-date': string }
  }
  debts: {
    key: string
    value: Debt
  }
}

let dbPromise: Promise<IDBPDatabase<MoneyflowSchema>> | null = null

function getDB(): Promise<IDBPDatabase<MoneyflowSchema>> {
  if (!dbPromise) {
    dbPromise = openDB<MoneyflowSchema>(DB_NAME, DB_VERSION, {
      upgrade(db) {
        const tx = db.createObjectStore('transactions', { keyPath: 'id' })
        tx.createIndex('by-date', 'date')
        db.createObjectStore('debts', { keyPath: 'id' })
      },
    })
  }
  return dbPromise
}

/** Caller may omit id — a UUID will be assigned before persist. */
export async function addTransaction(
  transaction: Omit<Transaction, 'id'> & { id?: string },
): Promise<void> {
  const db = await getDB()
  const row: Transaction = {
    ...transaction,
    id: transaction.id ?? crypto.randomUUID(),
  }
  await db.put('transactions', row)
}

export async function getTransactions(): Promise<Transaction[]> {
  const db = await getDB()
  return db.getAll('transactions')
}

export async function deleteTransaction(id: string): Promise<void> {
  const db = await getDB()
  await db.delete('transactions', id)
}

export async function addDebt(
  debt: Omit<Debt, 'id'> & { id?: string },
): Promise<void> {
  const db = await getDB()
  const row: Debt = {
    ...debt,
    id: debt.id ?? crypto.randomUUID(),
  }
  await db.put('debts', row)
}

export async function getDebts(): Promise<Debt[]> {
  const db = await getDB()
  return db.getAll('debts')
}
