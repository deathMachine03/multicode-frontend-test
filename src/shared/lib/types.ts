export interface Contact {
  id: string
  fullName: string
  email: string
  tel: string
}

export type ContactFormValues = Omit<Contact, "id">
