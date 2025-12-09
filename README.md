# Authentication Bypass Exploit – Node.js

This repository documents a Proof‑of‑Concept (PoC) exploit used to demonstrate insecure access control on the following web application environment:

- Main Web App: `http://147.93.72.212:8085`
- Admin API Endpoint: `http://147.93.72.212:3003/api/admin/flag`

This assessment was performed on a controlled academy challenge server with full authorization.

---

## Technical Overview

During the challenge, it was discovered that the backend application trusted **client‑side controlled values** such as the `User-Agent` and `Referer` headers to authorize access.

Because of this:

- Users could **bypass login** without valid credentials
- The dashboard would load after editing `localStorage.user`
- The protected `/api/admin/flag` endpoint was accessible with **forged browser headers**

There was **no server‑side authentication or authorization validation** before granting access to admin‑only resources.

---

## Vulnerabilities Identified

| Issue | OWASP Category | Status | Severity |
|------|----------------|--------|---------|
| Broken Access Control | A01 | Exploited | High |
| Header Manipulation | Improper Authorization | Exploited | High |

These vulnerabilities collectively allowed full bypass of the intended security mechanism.

---

## Attack Summary

The exploitation steps executed:

1. Login attempt to  
   `http://147.93.72.212:8085/login`  
   → Authentication not enforced

2. Modify `localStorage.user` in browser to:  
   `{"username": "cybercutie"}`  
   → Dashboard immediately loads

3. Access the admin API endpoint using forged headers:  
   `http://147.93.72.212:3003/api/admin/flag`  
   → Admin‑only data returned without real session

No cookies, tokens, or server‑validated sessions were required.

---

## Running the Exploit

### Requirements
- Node.js **v18+** (required to support the native `fetch()` API)

### Execution
Place the exploit script in the same directory and run:

```bash
node exploit.js
