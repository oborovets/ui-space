'use client';

import { Badge, Button, ConfirmDialog, EmptyState, toast } from '@org/ui';
import { Plus } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRef, useState } from 'react';

import { MemberAvatar } from '@/components/members/member-avatar';
import { MemberFormDialog } from '@/components/members/member-form-dialog';
import type { MemberFormTarget } from '@/components/members/member-form-dialog';
import { RowMenu } from '@/components/shared/row-menu';
import type { ChartColor } from '@/lib/colors';
import { deleteMemberAction, restoreMemberAction } from '@/server/actions/members';

export type MemberItem = {
  id: string;
  name: string;
  color: ChartColor;
  archived: boolean;
};

type FormState = { open: boolean; member: MemberFormTarget };

export function MemberList({ members }: Readonly<{ members: readonly MemberItem[] }>) {
  const t = useTranslations();
  const [form, setForm] = useState<FormState>({ open: false, member: null });
  const [deleting, setDeleting] = useState<MemberItem | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const lastTrigger = useRef<string | null>(null);

  function restoreFocus(event: Event) {
    const el = lastTrigger.current ? triggers.current.get(lastTrigger.current) : undefined;
    if (el) {
      event.preventDefault();
      el.focus();
    }
  }

  async function restore(member: MemberItem) {
    const result = await restoreMemberAction(member.id);
    if (!result.ok) toast(t(result.error as 'errors.generic'));
  }

  async function confirmDelete(member: MemberItem) {
    const result = await deleteMemberAction(member.id);
    if (!result.ok) {
      setDeleteError(result.error);
      throw new Error(result.error);
    }
    if (result.data.archived) toast(t('members.archivedNotice'));
    setDeleting(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <Button
          startIcon={<Plus />}
          onClick={() => {
            lastTrigger.current = null;
            setForm({ open: true, member: null });
          }}
        >
          {t('members.add')}
        </Button>
      </div>
      {members.length === 0 ? (
        <EmptyState title={t('members.empty')} size="sm" />
      ) : (
        <ul className="divide-y rounded-lg border">
          {members.map((member) => (
            <li key={member.id} className="flex items-center gap-3 px-4 py-2">
              <MemberAvatar name={member.name} color={member.color} />
              <span className="min-w-0 flex-1 truncate font-medium">{member.name}</span>
              {member.archived ? <Badge variant="secondary">{t('members.archived')}</Badge> : null}
              <RowMenu
                label={`${t('common.edit')}: ${member.name}`}
                triggerRef={(el) => {
                  if (el) triggers.current.set(member.id, el);
                  else triggers.current.delete(member.id);
                }}
                items={
                  member.archived
                    ? [
                        {
                          key: 'restore',
                          label: t('common.restore'),
                          onSelect: () => {
                            void restore(member);
                          },
                        },
                      ]
                    : [
                        {
                          key: 'edit',
                          label: t('common.edit'),
                          onSelect: () => {
                            lastTrigger.current = member.id;
                            setForm({
                              open: true,
                              member: { id: member.id, name: member.name, color: member.color },
                            });
                          },
                        },
                        {
                          key: 'delete',
                          label: t('common.delete'),
                          destructive: true,
                          onSelect: () => {
                            lastTrigger.current = member.id;
                            setDeleteError(null);
                            setDeleting(member);
                          },
                        },
                      ]
                }
              />
            </li>
          ))}
        </ul>
      )}
      <MemberFormDialog
        open={form.open}
        member={form.member}
        onOpenChange={(open) => {
          setForm((prev) => ({ ...prev, open }));
        }}
        onCloseAutoFocus={restoreFocus}
      />
      <ConfirmDialog
        open={deleting !== null}
        onOpenChange={(open) => {
          if (!open) setDeleting(null);
        }}
        onCloseAutoFocus={restoreFocus}
        variant="destructive"
        title={t('members.deleteTitle')}
        description={t('members.deleteDescription')}
        confirmLabel={t('common.delete')}
        cancelLabel={t('common.cancel')}
        onConfirm={() => (deleting ? confirmDelete(deleting) : undefined)}
      >
        <div role="alert">
          {deleteError ? (
            <p className="text-sm text-destructive">{t(deleteError as 'errors.generic')}</p>
          ) : null}
        </div>
      </ConfirmDialog>
    </div>
  );
}
