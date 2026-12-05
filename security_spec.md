# Security Specification — Nodirbek's IELTS

## 1. Data Invariants
1. Every personal productivity record (`studySessions`, `mockTests`, `habits`, `tasks`, `focusSessions`, `distractions`, `goals`, `weeklyReviews`) MUST live under `users/{userId}/...` and carry `userId == request.auth.uid`.
2. Users may only read, create, update, or delete records inside their own `users/{userId}` subtree, and only when authenticated with a verified email (`request.auth.token.email_verified == true`).
3. Document IDs on single-document operations (`get`, `create`, `update`, `delete`) must satisfy `isValidId(id)` (`^[a-zA-Z0-9_-]+$`, length `1..128`).
4. Every string field enforces strict `.size()` bounds; every array field enforces a hard `.size()` cap (e.g., `completedDates.size() <= 400`, `dashboardLayout.size() <= 12`).
5. `userId` and `createdAt` are immutable once created (`incoming().userId == existing().userId && incoming().createdAt == existing().createdAt`).
6. `createdAt` on create and `updatedAt` on both create and update must strictly equal `request.time` (server timestamp).
7. Updates must pass `isValid[Entity](incoming())` and `incoming().diff(existing()).affectedKeys().hasOnly(...)` for explicit update actions.

## 2. "Dirty Dozen" Adversarial Payloads
1. **Unauthenticated Read/Write**: `request.auth == null` attempting `get` or `create` on `users/userA/studySessions/s1` -> `PERMISSION_DENIED`.
2. **Unverified Email Spoof**: `request.auth.token.email_verified == false` attempting write -> `PERMISSION_DENIED`.
3. **Cross-Tenant Read**: `userB` attempting `get` or `list` on `users/userA/tasks` -> `PERMISSION_DENIED`.
4. **Cross-Tenant Ownership Spoof**: `userB` attempting `create` under `users/userB/tasks/t1` with `userId: "userA"` -> `PERMISSION_DENIED`.
5. **Shadow Field Injection**: `userA` attempting `create` or `update` on `users/userA/tasks/t1` with extra key `isAdmin: true` -> `PERMISSION_DENIED`.
6. **ID Poisoning**: `userA` attempting `create` with document ID exceeding 128 chars or containing invalid characters (`../bad`) -> `PERMISSION_DENIED`.
7. **Timestamp Forgery**: `userA` supplying a client timestamp `createdAt: 2020-01-01` instead of `request.time` -> `PERMISSION_DENIED`.
8. **Immutable Field Mutation**: `userA` attempting `update` modifying `createdAt` or `userId` -> `PERMISSION_DENIED`.
9. **Type / Range Poisoning**: `userA` writing `durationMins: 999999` or `listening: 12` (outside `0..9`) -> `PERMISSION_DENIED`.
10. **Oversized String / Denial of Wallet**: `userA` writing a 10KB string into `topic` (limit 140) or `notes` (limit 1000) -> `PERMISSION_DENIED`.
11. **Unbounded Array Injection**: `userA` writing 500 entries into `habits.completedDates` (cap 400) or non-string first element -> `PERMISSION_DENIED`.
12. **PII Leak Attempt**: `userB` attempting `get` or `list` on `users/userA` (contains email) -> `PERMISSION_DENIED`.
