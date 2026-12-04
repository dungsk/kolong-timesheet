// Settings. The client id is public by design (Google OAuth web client, no secret).
export const CLIENT_ID = '181624984633-ljorra3q0duqk2j3elm2jnh64ve88ql0.apps.googleusercontent.com';
export const SCOPE = 'https://www.googleapis.com/auth/drive.file'; // only files Korong apps created
export const DB = 'kolong-timesheet';  // IndexedDB on this device
export const FOLDER = '코롱이 노트';     // same Drive folder as before the split, so old records are already there

// one collection: rows by id, one Drive file per month ("ts-2026-12.json")
export const COLLECTIONS = [
  { name: 'ts', re: /^ts-\d{4}-\d{2}$/, fileOf: (id, row) => row.date ? 'ts-' + row.date.slice(0, 7) : null },
];

const SPRITES = ['love', 'default', 'tired', 'front', 'main', 'curious'];
export const SP = Object.fromEntries(SPRITES.map(n => [n, `sprites/${n}.webp`]));
