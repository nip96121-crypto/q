// 1. STRING (prompt o'zi string qaytaradi)
const userName = prompt("Ismingizni kiriting:");

// 2. NUMBER (string -> number)
const userAge = Number(prompt("Yoshingizni kiriting:"));

// 3. BOOLEAN (confirm orqali true/false)
const isStudent = confirm("Siz o'quvchimisiz? (OK = ha, Cancel = yo'q)");

// Natijalarni alertda chiqarish
confirm(
`Natijalar:
Ism: ${userName} (type: ${typeof userName})
Yosh: ${userAge} (type: ${typeof userAge})
O'quvchi: ${isStudent} (type: ${typeof isStudent})
`);