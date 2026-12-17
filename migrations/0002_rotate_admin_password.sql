-- Security: replace the legacy unsalted-SHA256 default admin credential with a salted PBKDF2 hash
-- and invalidate all existing sessions.
UPDATE admin_users SET password_hash = 'pbkdf2$100000$29d7cc23c3849cf56b321b13c0f9d68b$34474570a4f49e215deb2f58d7910ce0ca218803ab72d2a0ff7c1d645e52299c' WHERE email = 'admin@tanstone.com';
DELETE FROM admin_sessions;
