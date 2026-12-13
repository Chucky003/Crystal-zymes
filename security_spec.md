# Crystal Zymes Firestore Security Specification

## 1. Data Invariants
1. **PII Isolation**: `enquiries` contain customer PII (`fullName`, `businessEmail`, `phoneNumber`). Only verified administrators (`isAdmin()`) may `get`, `list`, `update`, or `delete` enquiries. Public visitors may only `create` an enquiry with `status == 'new'` and valid server timestamps (`createdAt == request.time`, `updatedAt == request.time`).
2. **Notification Config Isolation**: `adminConfig` stores internal notification email routing and is strictly restricted to verified administrators (`isAdmin()`).
3. **Catalog & Content Integrity**: `siteSettings`, `products`, `industries`, and `resources` are publicly readable corporate content, and strictly writable only by verified administrators (`isAdmin()`) with strict key allowlists (`hasAll`/`hasOnly`) and type/size bounds.
4. **Verified Admin Identity**: `isAdmin()` requires `request.auth != null && request.auth.token.email_verified == true` and either a matching document in `/admins/$(request.auth.uid)` or the bootstrapped project owner email (`c7739269@gmail.com`).
5. **Path Variable & Timestamp Integrity**: Every single-document target rule enforces `isValidId(id)`. Every `create` enforces `createdAt == request.time` (where applicable) and `updatedAt == request.time`, and every `update` enforces `updatedAt == request.time` and immutable `createdAt`.

## 2. Dirty Dozen Adversarial Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated Enquiry List**: Unauthenticated client runs `list` on `/enquiries` to scrape customer leads.
2. **Non-Admin Authenticated Enquiry Read**: Random Google user signs in and calls `get` on `/enquiries/{id}`.
3. **Spoofed Unverified Admin Email**: Authenticated user with `email: "c7739269@gmail.com"` but `email_verified: false` attempts to read `/enquiries`.
4. **Shadow Field Injection on Enquiry**: Public visitor submits `/enquiries/{id}` with an extra ghost field `{ isApproved: true }`.
5. **Forged Enquiry Status on Create**: Public visitor submits `/enquiries/{id}` with `status: "responded"` instead of `"new"`.
6. **Backdated Timestamp on Enquiry**: Public visitor submits `/enquiries/{id}` with a client-supplied `createdAt` instead of `request.time`.
7. **Oversized Message / Resource Poisoning**: Public visitor submits `/enquiries/{id}` with a 10,000-char `message` or a 300-char invalid document ID.
8. **Privilege Escalation on `/admins`**: Authenticated non-admin attempts to create `/admins/{uid}` with `role: "admin"`.
9. **Unauthorized Catalog Mutation**: Non-admin authenticated user attempts to update `/products/{id}` or `/siteSettings/main`.
10. **PII Leak on `/adminConfig`**: Public visitor attempts to read `/adminConfig/notifications` to harvest the internal notification destination email.
11. **Array Overflow on `/products`**: Admin attempts to write an array of >12 applications on `/products/{id}` or non-string array element.
12. **Immutable Field Tampering on `/enquiries`**: Admin update attempt omitting `updatedAt == request.time` or mutating `createdAt` on `/enquiries/{id}`.
