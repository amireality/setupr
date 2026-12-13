# Project rules

- Apply database schema and access-policy changes through Lovable Database migrations, preserving generated Drizzle migration history so the saved database changes remain reproducible.
- Use the shared email renderer and full rendered plain-text fallback for outgoing Resend emails; check SDK error results so failed sends are never reported as accepted.
