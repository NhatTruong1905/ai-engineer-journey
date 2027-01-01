create table public.study_sessions (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  topic_id text not null check (topic_id in (
    'python-basics', 'python-engineering', 'git-workflow', 'linux-terminal', 'sql-foundations', 'http-fastapi',
    'ml-math', 'data-analysis', 'classical-ml', 'evaluation', 'neural-networks', 'pytorch',
    'transformers', 'llm-limits', 'inference', 'structured-prompts', 'llm-apis', 'llm-operations',
    'document-ingestion', 'vector-search', 'retrieval', 'rag', 'langgraph', 'agent-tools', 'agent-safety',
    'model-data', 'fine-tuning', 'quantization', 'model-evals', 'deployment', 'testing', 'ai-evals',
    'observability', 'security', 'mlops', 'portfolio-projects', 'system-design', 'project-story', 'career-profile', 'interviews'
  )),
  studied_at timestamptz not null,
  duration_minutes integer not null check (duration_minutes between 1 and 1440),
  summary text not null check (length(summary) between 1 and 20000 and summary ~ '[^[:space:]]'),
  source_local_id text check (length(source_local_id) between 1 and 150),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default clock_timestamp(),
  unique (user_id, source_local_id)
);

create index study_sessions_owner_date on public.study_sessions (user_id, studied_at);
create index study_sessions_owner_id on public.study_sessions (user_id, id);

create function public.validate_study_session() returns trigger
language plpgsql set search_path = '' as $$
begin
  if new.studied_at > clock_timestamp() then
    raise exception 'Study time cannot be in the future' using errcode = '23514';
  end if;
  if tg_op = 'UPDATE' then
    if new.user_id <> old.user_id or new.id <> old.id
      or new.source_local_id is distinct from old.source_local_id
      or new.created_at <> old.created_at then
      raise exception 'Session identity and import source cannot change' using errcode = '23514';
    end if;
    new.updated_at := greatest(clock_timestamp(), old.updated_at + interval '1 microsecond');
  end if;
  new.summary := regexp_replace(new.summary, '^[[:space:]]+|[[:space:]]+$', '', 'g');
  return new;
end;
$$;
revoke all on function public.validate_study_session() from public, anon, authenticated;
create trigger study_sessions_validate before insert or update on public.study_sessions
  for each row execute function public.validate_study_session();

alter table public.study_sessions enable row level security;
revoke all on public.study_sessions from anon, authenticated;
grant select, delete on public.study_sessions to authenticated;
grant insert (id, user_id, topic_id, studied_at, duration_minutes, summary, source_local_id) on public.study_sessions to authenticated;
grant update (topic_id, studied_at, duration_minutes, summary) on public.study_sessions to authenticated;

create policy sessions_select_own on public.study_sessions for select to authenticated
  using ((select auth.uid()) = user_id);
create policy sessions_insert_own on public.study_sessions for insert to authenticated
  with check ((select auth.uid()) = user_id);
create policy sessions_update_own on public.study_sessions for update to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy sessions_delete_own on public.study_sessions for delete to authenticated
  using ((select auth.uid()) = user_id);
