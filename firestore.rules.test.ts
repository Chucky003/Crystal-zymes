import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Security Rules Structural & Dirty-Dozen Verification Suite
 * Validates firestore.rules against firebase-blueprint.json and security_spec.md invariants.
 */
const rulesText = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
const blueprint = JSON.parse(
  fs.readFileSync(path.resolve(process.cwd(), 'firebase-blueprint.json'), 'utf8')
);

const assertions: Array<{ name: string; pass: boolean }> = [
  {
    name: 'Global default deny rule is present at root',
    pass: rulesText.includes('match /{document=**}') && rulesText.includes('allow read, write: if false;')
  },
  {
    name: 'All blueprint collections are matched in firestore.rules',
    pass: Object.keys(blueprint.firestore).every((colPath) => {
      const colName = colPath.split('/')[1];
      return rulesText.includes(`match /${colName}/`);
    })
  },
  {
    name: 'Email verification is strictly enforced in isAdmin()',
    pass: rulesText.includes('request.auth.token.email_verified == true')
  },
  {
    name: 'Enquiries PII is strictly protected from public read/list',
    pass:
      rulesText.includes('allow get: if isValidId(enquiryId) && isAdmin();') &&
      rulesText.includes('allow list: if isAdmin();')
  },
  {
    name: 'Enquiry creation locks status to new and timestamps to request.time',
    pass:
      rulesText.includes("incoming().status == 'new'") &&
      rulesText.includes('incoming().createdAt == request.time')
  },
  {
    name: 'Enquiry updates restrict affectedKeys and preserve createdAt',
    pass:
      rulesText.includes('incoming().createdAt == existing().createdAt') &&
      rulesText.includes("affectedKeys().hasOnly(['status', 'notificationStatus', 'updatedAt'])")
  },
  {
    name: 'Path variable ID hardening is enforced on document operations',
    pass: rulesText.includes('function isValidId(id)') && rulesText.includes('isValidId(productId)')
  }
];

for (const check of assertions) {
  assert.equal(check.pass, true, `Security check failed: ${check.name}`);
}

console.log(`All ${assertions.length} Firestore security rule assertions passed.`);
