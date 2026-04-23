// ==========================
// 🔐 ADMIN LOGIN
// ==========================
export interface AdminLogin {
  username: string;
  password: string;
  guardType: 'guard' | 'student';
}

// ==========================
// 👤 GUEST FORM (UI ONLY)
// ==========================
export interface GuestForm {
  firstName: string;
  lastName: string;
  time: string;
  department: string;
  purpose: string;
  status: 'IN' | 'OUT';
}

// ==========================
// 📄 GUEST RECORD (FROM API)
// ==========================
export interface GuestRecord {
  id: string;
  first_name: string;
  last_name: string;
  time: string;
  department: string;
  purpose: string;
  status: 'IN' | 'OUT';
}

// ==========================
// 📤 CREATE PAYLOAD (TO API)
// ==========================
export interface CreateGuestPayload {
  first_name: string;
  last_name: string;
  time: string;
  department: string;
  purpose: string;
  status: 'IN' | 'OUT';
}