import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createContact, deleteContact, getContacts, updateContact } from "@/shared/lib/api"
import type { ContactFormValues } from "@/shared/lib/types"

const KEY = ["contacts"] as const

export function useContactsList() {
  return useQuery({ queryKey: KEY, queryFn: getContacts })
}

export function useCreateContact() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: createContact,
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  })
}

export function useUpdateContact() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: ContactFormValues }) =>
      updateContact(id, payload),
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  })
}

export function useDeleteContact() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: deleteContact,
    onSuccess: () => qc.invalidateQueries({ queryKey: KEY }),
  })
}
