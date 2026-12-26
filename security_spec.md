# Security Specification — DSA Infotech Admin Dashboard

## 1. Data Invariants & Access Model
1. **Default-Deny Catch-All**: Every path not explicitly matched is denied (`allow read, write: if false`).
2. **Verified Admin Gate (`isAdmin()`)**: Requires `request.auth != null`, `request.auth.token.email_verified == true`, and either the bootstrapped owner email (`imayubalam@gmail.com`) or existence of `/admins/$(request.auth.uid)`.
3. **PII Isolation**: `/enquiries`, `/contacts`, and `/career_applications` contain PII (`email`, `phone`). Only verified admins can `get`, `list`, `update`, or `delete` them. Public visitors may only `create` valid submissions with `status == 'new'`.
4. **No Shadow Fields / Internal Notes on Public Create**: Public create operations enforce `keys().hasAll(...)` and `keys().hasOnly(...)` excluding `notes`.
5. **Immutable Audit Fields**: `createdAt` and `refCode` cannot be modified on update; `createdAt` and `updatedAt` are pinned to `request.time`.
6. **Public Role Queries**: `/open_roles` allows public `get` and `list` only when `resource.data.active == true`. Admins may read and manage all roles.
7. **Path ID Poisoning Guard**: Every single-document `get`, `create`, `update`, `delete` enforces `isValidId(id)` (`size <= 128` and `^[a-zA-Z0-9_\-]+$`).

## 2. The "Dirty Dozen" Adversarial Payloads (Must All Return `PERMISSION_DENIED`)
1. **Unauthenticated read of `/enquiries`**: `GET /enquiries` without auth -> Denied.
2. **Non-admin authenticated read of `/contacts`**: `GET /contacts/abc123` with verified non-admin email -> Denied.
3. **Unverified admin email spoof**: `GET /enquiries` with `email: 'imayubalam@gmail.com'` and `email_verified: false` -> Denied.
4. **Shadow field on public quote create**: `POST /enquiries/eq1` including `isAdmin: true` -> Denied.
5. **Injected status shortcut on public quote create**: `POST /enquiries/eq1` with `status: 'won'` instead of `'new'` -> Denied.
6. **Internal notes injection on public contact create**: `POST /contacts/c1` containing `notes: 'approved'` -> Denied.
7. **Forged client timestamp on create**: `POST /contacts/c1` with `createdAt: '2020-01-01T00:00:00Z'` instead of `request.time` -> Denied.
8. **Oversized payload / denial-of-wallet string**: `POST /career_applications/app1` with `message` > 3000 chars -> Denied.
9. **Path ID poisoning**: `POST /contacts/invalid$id!@#` -> Denied.
10. **Self-promotion in `/admins`**: Non-admin `POST /admins/myUid` with `{ role: 'admin' }` -> Denied.
11. **Value poisoning on admin update**: Admin `PATCH /enquiries/eq1` with `{ status: 12345 }` -> Denied.
12. **Reading paused job role publicly**: Unauthenticated `GET /open_roles/role1` where `active: false` -> Denied.
