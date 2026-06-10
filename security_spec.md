# Security Specification - ShowStars

This document details the Zero-Trust attribute-based security invariants and potential vulnerability payloads ("The Dirty Dozen") to test security posture.

## 1. Data Invariants

1. **Owner Integrity**: Users can only create or update documents (concert logs, upcoming events, custom lists, user profiles, likes, comments) if the fields representing ownership (`userId`, `followerId`, etc.) strictly match their authenticated UID (`request.auth.uid`).
2. **Profile Lock**: Users can write, edit, or delete only their own profile mapping under `users/{userId}`. They cannot set roles or permissions.
3. **No Terminal Bypasses**: Immutable timestamps (like `createdAt`) must be guaranteed by the server's timestamp (`request.time`) on creation.
4. **Isolated ticket PII**: Digital entry tickets might contain PII or QR code images. If `isTicketPrivate` is set to true, only the owning user can retrieve the ticketUrl.
5. **No Orphaned Interactions**: You can only add a Comment or Like to a Concert record that exists (verified via relational checks in rules).
6. **Unique ID String Size Limit**: To combat Denial-of-Wallet attacks, all document IDs and incoming values must have strict size bounds (e.g. `id.size() <= 128` and attributes `artistName.size() <= 100`).

---

## 2. The "Dirty Dozen" Exploits (Payloads designed to break rules)

Here are the 12 scenario payloads that **MUST** be rejected by firestore security rules:

1. **User profile spoofing**: Authenticated User `alice` attempts to update `users/bob` with her own bio.
2. **Privilege spoofing**: User `alice` tries to inject `isAdmin: true` into her own user profile document.
3. **Identity fraud (Concert Creation)**: User `alice` submits a concert log where `userId` is set to `bob`.
4. **Historical update tampering**: User `bob` attempts to modify the `createdAt` timestamp of a concert long after it was created.
5. **Private Ticket Access Leak**: User `alice` tries to fetch `concerts/bob_show_1` where `isTicketPrivate` is true and `userId` is `bob`.
6. **Ghost fields injection**: User `alice` updates a concert but injects undocumented attributes like `isFeaturedPromo: true`.
7. **Social follow spoofing**: User `alice` creates a follow link `bob_to_charlie` claiming `followerId` is `bob` when her own auth is `alice`.
8. **Malicious ID injection (Denial of Wallet)**: User `alice` creates an upcoming event with an incredibly long ID: a 1.5KB junk string.
9. **Invalid rating value**: User `alice` logs a concert rating of `9.5/5` or `-1.5/5`.
10. **Orphaned comments**: User `alice` attempts to write a comment on a concert with a non-existent or fake `concertId`.
11. **Client timestamp manipulation**: User `alice` sends a creation record with `createdAt` backdated to 2020 on the client payload instead of `request.time`.
12. **Comment author hijack**: User `alice` writes a comment but sets `userDisplayName` to "Official Admin".

These scenarios are locked down in `firestore.rules`.
