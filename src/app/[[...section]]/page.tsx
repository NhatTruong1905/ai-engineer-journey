import { notFound } from 'next/navigation';
import { Workspace, type Section } from '@/components/workspace';
const sections = [
  'dashboard',
  'roadmap',
  'resources',
  'projects',
  'notes',
  'sessions',
  'ai-mentor',
  'settings',
];
export default async function Page({ params }: { params: Promise<{ section?: string[] }> }) {
  const { section } = await params;
  const view = section?.[0] ?? 'dashboard';
  if ((section?.length ?? 0) > 1 || !sections.includes(view as Section)) notFound();
  return <Workspace section={view as Section} />;
}
