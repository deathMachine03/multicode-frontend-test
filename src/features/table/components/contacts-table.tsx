import type { Contact } from "@/shared/lib/types"
import { Button } from "@/shared/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/ui/table"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu"

import { Avatar, AvatarFallback } from "@/shared/ui/avatar"

export function ContactsTable({
  rows,
  isDeleting,
  onDelete,
  onRowDoubleClick,
}: {
  rows: Contact[]
  isDeleting: boolean
  onDelete: (id: string) => void
  onRowDoubleClick: (id: string) => void
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-10 text-center">
        <div className="text-lg font-medium">Ничего не найдено</div>
        <div className="mt-1 text-sm text-muted-foreground">
          Измените поиск или добавьте контакт.
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-xl border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Контакт</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Tel</TableHead>
            <TableHead className="w-[80px] text-right" />
          </TableRow>
        </TableHeader>

        <TableBody>
          {rows.map((r) => {
            const initials =
              r.fullName
                .split(" ")
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase())
                .join("") || "?"

            return (
              <TableRow
                key={r.id}
                className="cursor-pointer"
                onDoubleClick={() => onRowDoubleClick(r.id)}
              >
                <TableCell className="py-4">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-9 w-9">
                      <AvatarFallback>{initials}</AvatarFallback>
                    </Avatar>

                    <div className="leading-5">
                      <div className="font-medium">{r.fullName}</div>
                      <div className="text-xs text-muted-foreground font-mono">
                        {r.id}
                      </div>
                    </div>
                  </div>
                </TableCell>

                <TableCell className="py-4 text-muted-foreground">
                  {r.email}
                </TableCell>

                <TableCell className="py-4 text-muted-foreground font-mono">
                  {r.tel}
                </TableCell>

                <TableCell className="py-4 text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" disabled={isDeleting}>
                        ⋯
                      </Button>
                    </DropdownMenuTrigger>

                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={() => onRowDoubleClick(r.id)}
                      >
                        Редактировать
                      </DropdownMenuItem>

                      <DropdownMenuItem
                        className="text-destructive focus:text-destructive"
                        onClick={() => onDelete(r.id)}
                      >
                        Удалить
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
