import { useEffect, useMemo } from "react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog"
import { Button } from "@/shared/ui/button"
import { Input } from "@/shared/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/ui/form"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import { contactSchema, type ContactSchema } from "@/shared/lib/schemas"
import { useContactsList, useUpdateContact } from "@/features/table/hooks/use-contacts"

export function ContactEditModal({
  id,
  onClose,
}: {
  id: string
  onClose: () => void
}) {
  const { data } = useContactsList()
  const update = useUpdateContact()

  const contact = useMemo(() => (data ?? []).find((x) => x.id === id), [data, id])

  const form = useForm<ContactSchema>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      fullName: "",
      email: "",
      tel: "",
    },
    mode: "onSubmit",
  })

  useEffect(() => {
    if (!contact) return
    form.reset({
      fullName: contact.fullName,
      email: contact.email,
      tel: contact.tel,
    })
  }, [contact, form])

  const onSubmit = (values: ContactSchema) => {
    update.mutate(
      { id, payload: values },
      {
        onSuccess: onClose,
      }
    )
  }

  const title = contact ? `Редактировать контакт` : `Контакт не найден`

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[520px]">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {!contact ? (
          <div className="space-y-4">
            <div className="text-sm text-muted-foreground">
              Запись с id: <span className="font-mono">{id}</span> отсутствует.
            </div>
            <div className="flex justify-end">
              <Button variant="outline" onClick={onClose}>
                Закрыть
              </Button>
            </div>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>ФИО</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="tel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Телефон</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {update.isError && (
                <div className="text-sm text-red-600">
                  {String(update.error?.message ?? "Ошибка сохранения")}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  disabled={update.isPending}
                >
                  Отмена
                </Button>
                <Button type="submit" disabled={update.isPending}>
                  {update.isPending ? "Сохранение..." : "Сохранить"}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </DialogContent>
    </Dialog>
  )
}
