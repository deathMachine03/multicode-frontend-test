import type { Contact, ContactFormValues } from "./types"

const LS_KEY = "contacts.v1"

const seed: Contact[] = [
  { id: "1", fullName: "Ivan Petrov", email: "ivan@mail.com", tel: "+77001234567" },
  { id: "2", fullName: "Anna Ivanova", email: "anna@mail.com", tel: "+77007654321" },
]

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v))
const makeId = () => String(Date.now())

function loadContacts(): Contact[] {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (!raw) {
      localStorage.setItem(LS_KEY, JSON.stringify(seed))
      return clone(seed)
    }
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) throw new Error("Invalid LS format")
    return parsed as Contact[]
  } catch {
    localStorage.setItem(LS_KEY, JSON.stringify(seed))
    return clone(seed)
  }
}

function saveContacts(next: Contact[]) {
  localStorage.setItem(LS_KEY, JSON.stringify(next))
}

export async function getContacts(): Promise<Contact[]> {
  await sleep(250)
  return clone(loadContacts())
}

export async function createContact(payload: ContactFormValues): Promise<Contact> {
  await sleep(250)
  const contacts = loadContacts()
  const row: Contact = { id: makeId(), ...payload }
  const next = [...contacts, row]
  saveContacts(next)
  return clone(row)
}

export async function updateContact(id: string, payload: ContactFormValues): Promise<Contact> {
  await sleep(250)
  const contacts = loadContacts()
  const idx = contacts.findIndex((x) => x.id === id)
  if (idx === -1) throw new Error("Not found")
  const updated: Contact = { ...contacts[idx], ...payload }
  const next = contacts.slice()
  next[idx] = updated
  saveContacts(next)
  return clone(updated)
}

export async function deleteContact(id: string): Promise<Contact> {
  await sleep(250)
  const contacts = loadContacts()
  const idx = contacts.findIndex((x) => x.id === id)
  if (idx === -1) throw new Error("Not found")
  const removed = contacts[idx]
  const next = contacts.filter((x) => x.id !== id)
  saveContacts(next)
  return clone(removed)
}

export function resetContacts() {
  saveContacts(seed)
}
