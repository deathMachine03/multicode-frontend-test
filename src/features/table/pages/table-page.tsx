import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useMemo, useState } from "react";

import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Badge } from "@/shared/ui/badge";
import { Separator } from "@/shared/ui/separator";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";

import { useContactsList, useDeleteContact } from "../hooks/use-contacts";
import { ContactsTable } from "../components/contacts-table";
import { ContactCreateModal } from "@/features/contact-create/pages/contact-create-modal";
import { ContactEditModal } from "@/features/contact-edit/pages/contact-edit-modal";
import { ContactsSkeleton } from "../components/contacts-skeleton";

export function TablePage() {
  const nav = useNavigate();
  const { id } = useParams();
  const location = useLocation();

  const isCreate = location.pathname.endsWith("/new");
  const isEdit = Boolean(id);

  const { data, isLoading, isError, error } = useContactsList();
  const del = useDeleteContact();

  const rows = data ?? [];

  const [search, setSearch] = useState("");
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((x) =>
      [x.fullName, x.email, x.tel].some((v) => v.toLowerCase().includes(q))
    );
  }, [rows, search]);

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-10xl px-6 py-10">
        <Card className="border-muted/60 bg-card/60 backdrop-blur supports-[backdrop-filter]:bg-card/40 shadow-sm">
          <CardHeader className="space-y-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1">
                <CardTitle className="text-2xl tracking-tight">
                  Contacts
                </CardTitle>
                <CardDescription>
                  Управление контактами: создание, редактирование, удаление.
                </CardDescription>

                <div className="pt-2 flex flex-wrap gap-2">
                  <Badge variant="secondary" className="border">
                    Total: {rows.length}
                  </Badge>
                </div>
              </div>

              <Button onClick={() => nav("/table/new")} className="sm:mt-1">
                Добавить
              </Button>
            </div>

            <Separator />

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Поиск по ФИО / email / телефону"
                className="sm:max-w-[360px]"
              />

              <div className="text-xs text-muted-foreground">
                Подсказка: double click по строке — редактирование.
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-2">
            {isLoading && <ContactsSkeleton />}

            {isError && (
              <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive">
                {String(error?.message ?? "Ошибка загрузки")}
              </div>
            )}

            {!isLoading && !isError && (
              <ContactsTable
                rows={filtered}
                isDeleting={del.isPending}
                onDelete={(rowId) => del.mutate(rowId)}
                onRowDoubleClick={(rowId) => nav(`/table/${rowId}`)}
              />
            )}
          </CardContent>
        </Card>

        {isCreate && <ContactCreateModal onClose={() => nav("/table")} />}
        {isEdit && <ContactEditModal id={id!} onClose={() => nav("/table")} />}
      </div>
    </div>
  );
}
