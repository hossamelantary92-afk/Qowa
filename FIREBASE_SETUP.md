# QOWA Firebase preparation

Status: disabled by design. The application continues using localStorage; no sign-in, cloud reads or writes are performed.

Activation checklist:
1. Create a Firebase project and register a web application. Copy only its public web configuration into firebase-config.js.
2. Enable Google Authentication and add the actual production hostname to Authorized domains. Test Safari and installed iOS PWA sign-in.
3. Create Firestore in an appropriate region; keep deny-all rules until the final per-user rules and data validation are tested.
4. Implement and test the sync layer: users/{uid}/sessions/{sessionId} for immutable completed workout records, users/{uid}/settings/profile for versioned settings. Reject unauthorized access, validate payloads, and test cross-account isolation. Never silently upload one account's local data into another account. Ask for explicit confirmation before first migration. Merge sessions by stable ID, surface conflicting records rather than overwrite them, and reconcile settings explicitly.
5. Preserve local storage and offline training; keep pending writes scoped to the authenticated UID and show their status. Test reconnect, sign-out, two devices, conflicting edits, malformed records and backups. Do not upload active sessions by default.
6. Only after passing those tests, enable the flag and expose sign-in and sync controls. The connection adapter is preparatory only; it is not a working sync engine.

References: https://firebase.google.com/docs/web/alt-setup
https://firebase.google.com/docs/auth/web/start
https://firebase.google.com/docs/firestore/security/get-started
