-- Load a saved invitation in the old format before applying the privacy migration.
insert into auth.users (id) values ('c0000000-0000-4000-8000-000000000001');
insert into public.invitations (id, user_id, title, slug, content)
values (
  'c0000000-0000-4000-8000-000000000002',
  'c0000000-0000-4000-8000-000000000001',
  'Legacy invitation',
  'legacy-invitation',
  '{"section":"demo","rsvpWebhookUrl":"https://script.google.com/macros/s/legacy-example/exec"}'
);
