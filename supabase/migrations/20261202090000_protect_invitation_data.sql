-- Keep invitation management and guest responses scoped to the owner.
drop policy "Anyone can read invitations" on public.invitations;
create policy "Owners can read invitations" on public.invitations
  for select to authenticated using (user_id = (select auth.uid()));

drop policy "Authenticated users can read RSVP" on public.rsvp_responses;
create policy "Invitation owners can read RSVP" on public.rsvp_responses
  for select to authenticated using (
    exists (
      select 1 from public.invitations as invitation
      where invitation.id = invitation_id
        and invitation.user_id = (select auth.uid())
    )
  );

create index invitations_user_id_idx on public.invitations (user_id);

-- Move existing webhook configuration out of the public invitation payload.
create table public.invitation_integrations (
  invitation_id uuid primary key references public.invitations(id) on delete cascade,
  rsvp_webhook_url text not null
);

alter table public.invitation_integrations enable row level security;
revoke all on public.invitation_integrations from public, anon, authenticated;
grant select, insert, update, delete on public.invitation_integrations to authenticated;

create policy "Owners can manage invitation integrations"
  on public.invitation_integrations for all to authenticated
  using (
    exists (
      select 1 from public.invitations as invitation
      where invitation.id = invitation_id
        and invitation.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1 from public.invitations as invitation
      where invitation.id = invitation_id
        and invitation.user_id = (select auth.uid())
    )
  );

insert into public.invitation_integrations (invitation_id, rsvp_webhook_url)
select id, content ->> 'rsvpWebhookUrl'
from public.invitations
where jsonb_typeof(content -> 'rsvpWebhookUrl') = 'string'
  and btrim(content ->> 'rsvpWebhookUrl') <> '';

update public.invitations
set content = content - 'rsvpWebhookUrl'
where jsonb_typeof(content) = 'object' and content ? 'rsvpWebhookUrl';

-- Public reads return one shareable invitation, never its owner or settings.
create function public.get_public_invitation(invitation_slug text)
returns table (id uuid, content jsonb)
language sql stable security definer set search_path = ''
as $$
  select invitation.id, case when jsonb_typeof(invitation.content) = 'object'
    then invitation.content - 'rsvpWebhookUrl' else invitation.content end
  from public.invitations as invitation
  where invitation.slug = invitation_slug and not invitation.is_template
$$;

revoke all on function public.get_public_invitation(text) from public;
grant execute on function public.get_public_invitation(text) to anon, authenticated;

-- The INSERT policy can validate the target without giving guests table reads.
create schema if not exists private;
grant usage on schema private to anon, authenticated;
create function private.accepts_rsvp(target_id uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.invitations
    where id = target_id and not is_template
  )
$$;

revoke all on function private.accepts_rsvp(uuid) from public;
grant execute on function private.accepts_rsvp(uuid) to anon, authenticated;

drop policy "Anyone can submit RSVP" on public.rsvp_responses;
create policy "Guests can submit RSVP to invitations" on public.rsvp_responses
  for insert to anon, authenticated with check (
    private.accepts_rsvp(invitation_id)
    and char_length(btrim(full_name)) between 1 and 100
    and char_length(btrim(phone)) between 1 and 30
    and char_length(coalesce(message, '')) <= 500
    and adults between 0 and 10
    and children between 0 and 10
    and case when guest_names is null then true
      when jsonb_typeof(guest_names) = 'array' then jsonb_array_length(guest_names) <= 20
      else false
    end
  );
