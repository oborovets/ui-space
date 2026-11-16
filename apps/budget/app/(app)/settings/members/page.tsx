import { getTranslations } from 'next-intl/server';

import { MemberList } from '@/components/members/member-list';
import { PageHeader } from '@/components/shell/page-header';
import { SettingsBreadcrumb } from '@/components/shell/settings-breadcrumb';
import { parseChartColor } from '@/lib/colors';
import { listMembers } from '@/server/queries/members';
import { requireFamily } from '@/server/session';

export async function generateMetadata() {
  const t = await getTranslations('members');
  return { title: t('title') };
}

export default async function MembersPage() {
  const { familyId } = await requireFamily();
  const [t, members] = await Promise.all([
    getTranslations('members'),
    listMembers(familyId, { includeArchived: true }),
  ]);

  return (
    <>
      <SettingsBreadcrumb current={t('title')} />
      <PageHeader title={t('title')} />
      <MemberList
        members={members.map((member) => ({
          id: member.id,
          name: member.name,
          color: parseChartColor(member.color),
          archived: member.archivedAt !== null,
        }))}
      />
    </>
  );
}
