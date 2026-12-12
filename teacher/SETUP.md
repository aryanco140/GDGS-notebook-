# GDGS Teacher Studio V2 — integration notes

This teacher-only prototype shares the GDGS Notebook hosting URL. The student dashboard and main entry page are not modified by this release.

## Teacher authentication
A school-authorized adult administrator must create or approve a Firebase project, enable Email/Password authentication, add the GitHub Pages host to authorized domains, and create approved teacher accounts. In teacher/index.html, replace the empty public Firebase web configuration object in the module script with the project's public web configuration. Never commit service-account credentials, private keys or AI API keys.

Verify teacher email addresses and assign the teacher:true custom claim through a trusted server-side Firebase Admin SDK environment, never through client-side code. The existing gate requires both verified email and the teacher claim. Disable or restrict demo access before a real deployment. The gate is not protection for public static source files or browser-local data.

For actual student records use a school-approved backend, per-user and per-class authorization and database rules that independently check verified identities and roles on every operation. Browser-local demo storage must not be used for confidential records.

## Student dashboard handoff
Teacher Studio > Student integration exports a JSON file with version:2 and items containing id, type, title, subject, grade, date, body. Allowed types: notes, assignments, announcements. This is an explicit export of reviewed non-sensitive drafts, not automatic publishing. Parth can use the schema to design an integration. A future shared API must validate contents and enforce authorized class access. Do not import real records into public GitHub files.

## AI and voice
The existing indexed assistant and teaching templates work without a paid generative model. Live AI requires an approved backend with server-only keys, appropriate usage limits and student safeguards. Browser speech recognition is optional and may use a remote browser service.

## Offline
Use Offline mode > Enable offline access on HTTPS. The service worker is scoped to the teacher directory. External textbooks, cloud login and shared assistant are not guaranteed offline. No offline cache contains protected backend data.

## Study materials
The teacher library links to the existing GDGS public catalogue and official resources for Classes 1–12. Complete textbook copies and all chapter-wise notes are not embedded. Add original or appropriately licensed resources after review.

## Verification
Test the demo in Chrome and a mobile browser, including navigation, creation/edit/delete, export, whiteboard, offline reload, and browser storage limits. Test verified and unauthorized accounts in a separate Firebase project before production. Test server rules before storing real records.
