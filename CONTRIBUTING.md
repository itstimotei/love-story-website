# Contributing to WeddingStudio

Open an issue for a bug or a proposed change. Include the route or editor mode, browser, viewport, and what you expected to happen. Use synthetic data and redact invitation links, email addresses, phone numbers, and credentials from screenshots and logs.

## Development

1. Follow the [local setup](README.md#local-setup) and create a branch from `main`.
2. Keep the scope of each commit clear. Preserve existing invitation and Studio template formats when changing the editor or renderer.
3. Add a test for a new behavior or a regression. Add a new SQL migration for schema and policy changes.
4. Run the [verification commands](README.md#verify-changes).
5. Open a pull request with the user-facing impact, checks run, and any deployment requirements. Include screenshots for visual changes when useful.

Test interface changes with a keyboard and at phone, tablet, and desktop sizes. For access changes, cover a signed-out guest, an organizer who owns the invitation, and a different organizer. Keep browser-visible configuration in `.env.example` and update the README when setup changes.

By submitting a contribution, you agree to license it under the project's [MIT License](LICENSE).
