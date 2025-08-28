import localforage from "localforage";
import { matchSorter } from "match-sorter";
import { sortBy } from "sort-by-typescript";

// Contact type
export type Contact = {
  id: string;
  first?: string;
  last?: string;
  createdAt: number;
  favorite?: boolean;
  avatar?: string;
  twitter?: string;
  notes?: string;
};

// Utility type for update
export type ContactUpdate = Partial<Omit<Contact, "id" | "createdAt">>;

export async function getContacts(query?: string): Promise<Contact[]> {
  await fakeNetwork(`getContacts:${query}`);
  let contacts: Contact[] =
    (await localforage.getItem<Contact[]>("contacts")) ?? [];

  if (query) {
    contacts = matchSorter(contacts, query, { keys: ["first", "last"] });
  }

  return contacts.sort(sortBy("last", "createdAt"));
}

export async function createContact(): Promise<Contact> {
  await fakeNetwork();
  const id = Math.random().toString(36).substring(2, 9);

  const contact: Contact = { id, createdAt: Date.now() };
  const contacts = await getContacts();
  contacts.unshift(contact);
  await set(contacts);

  return contact;
}

export async function getContact(id: string): Promise<Contact | null> {
  await fakeNetwork(`contact:${id}`);
  const contacts: Contact[] =
    (await localforage.getItem<Contact[]>("contacts")) ?? [];
  const contact = contacts.find((c) => c.id === id);
  return contact ?? null;
}

export async function updateContact(
  id: string,
  updates: ContactUpdate
): Promise<Contact> {
  await fakeNetwork();
  const contacts: Contact[] =
    (await localforage.getItem<Contact[]>("contacts")) ?? [];
  const contact = contacts.find((c) => c.id === id);

  if (!contact) throw new Error(`No contact found for ${id}`);

  Object.assign(contact, updates);
  await set(contacts);

  return contact;
}

export async function deleteContact(id: string): Promise<boolean> {
  const contacts: Contact[] =
    (await localforage.getItem<Contact[]>("contacts")) ?? [];
  const index = contacts.findIndex((c) => c.id === id);

  if (index > -1) {
    contacts.splice(index, 1);
    await set(contacts);
    return true;
  }

  return false;
}

function set(contacts: Contact[]): Promise<Contact[]> {
  return localforage.setItem("contacts", contacts);
}

// fake a cache so we don't slow down stuff we've already seen
let fakeCache: Record<string, boolean> = {};

async function fakeNetwork(key?: string): Promise<void> {
  if (!key) {
    fakeCache = {};
  }

  if (key && fakeCache[key]) {
    return;
  }

  if (key) {
    fakeCache[key] = true;
  }

  return new Promise((res) => {
    setTimeout(res, Math.random() * 800);
  });
}
