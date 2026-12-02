begin;

do $$
begin
  if (select content from public.invitations where slug = 'legacy-invitation')
    is distinct from '{"section":"demo"}'::jsonb then
    raise exception 'Legacy integration value was not stripped from the invitation';
  end if;
  if (select rsvp_webhook_url from public.invitation_integrations
    where invitation_id = 'c0000000-0000-4000-8000-000000000002')
    is distinct from 'https://script.google.com/macros/s/legacy-example/exec' then
    raise exception 'Legacy integration value was not preserved';
  end if;
end
$$;

insert into auth.users (id) values
  ('a0000000-0000-4000-8000-000000000001'),
  ('a0000000-0000-4000-8000-000000000002');

insert into public.invitations (id, user_id, title, slug, is_template, content) values
  ('b0000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000001',
   'Shareable invitation', 'sample-invitation', false, '{"example": true, "rsvpWebhookUrl": "private setting"}'),
  ('b0000000-0000-4000-8000-000000000002', 'a0000000-0000-4000-8000-000000000001',
   'Private template', 'sample-template', true, '{}');

insert into public.invitation_integrations (invitation_id, rsvp_webhook_url)
values ('b0000000-0000-4000-8000-000000000001', 'https://script.google.com/macros/s/example/exec');

set local role anon;
do $$
begin
  if exists (select 1 from public.invitations) then raise exception 'Guests can list invitations'; end if;
  if (select content from public.get_public_invitation('sample-invitation'))
    is distinct from '{"example": true}'::jsonb then raise exception 'Public lookup leaked private content or failed'; end if;
  if exists (select 1 from public.get_public_invitation('sample-template')) then
    raise exception 'Private template is publicly readable';
  end if;
end
$$;

insert into public.rsvp_responses (invitation_id, full_name, attendance, phone)
values ('b0000000-0000-4000-8000-000000000001', 'Test Guest', 'yes', '0700000000');

do $$
begin
  if exists (select 1 from public.rsvp_responses) then raise exception 'Guests can read RSVP rows'; end if;
  begin
    insert into public.rsvp_responses (invitation_id, full_name, attendance, phone)
    values ('b0000000-0000-4000-8000-000000000002', 'Test Guest', 'yes', '0700000000');
    raise exception 'Template accepts RSVP submissions';
  exception when insufficient_privilege then null;
  end;
  begin
    insert into public.rsvp_responses (invitation_id, full_name, attendance, phone, adults)
    values ('b0000000-0000-4000-8000-000000000001', 'Test Guest', 'yes', '0700000000', 11);
    raise exception 'Invalid guest count accepted';
  exception when insufficient_privilege then null;
  end;
end
$$;

set local role authenticated;
select set_config('request.jwt.claim.sub', 'a0000000-0000-4000-8000-000000000002', true);
do $$
begin
  if exists (select 1 from public.invitation_integrations) then raise exception 'Other account can read private settings'; end if;
  if exists (select 1 from public.rsvp_responses) then raise exception 'Other account can read RSVP rows'; end if;
  if exists (select 1 from public.invitations) then raise exception 'Other account can list owner invitations'; end if;
  update public.invitation_integrations set rsvp_webhook_url = 'modified by another account';
  if found then raise exception 'Other account can modify settings'; end if;
end
$$;

select set_config('request.jwt.claim.sub', 'a0000000-0000-4000-8000-000000000001', true);
do $$
begin
  if (select count(*) from public.invitations) <> 2 then raise exception 'Owner cannot manage invitations'; end if;
  if (select count(*) from public.rsvp_responses) <> 1 then raise exception 'Owner cannot read RSVP rows'; end if;
  if (select count(*) from public.invitation_integrations) <> 1 then raise exception 'Owner cannot read settings'; end if;
  update public.invitation_integrations set rsvp_webhook_url = 'updated by owner';
  if not found then raise exception 'Owner cannot update settings'; end if;
end
$$;
rollback;
