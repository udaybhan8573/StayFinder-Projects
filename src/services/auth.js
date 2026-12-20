export const USERS_KEY = "stayfinder-users";
export const CURRENT_USER_KEY = "stayfinder-current-user";
export const isAuthenticatedUser = (user) => Boolean(user?.id && user?.email);

export function readDemoUsers(storage = localStorage) {
  try {
    return JSON.parse(storage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function registerDemoUser(
  { name, email, phone, password, confirmPassword },
  storage = localStorage,
) {
  const normalizedEmail = email.trim().toLowerCase();
  const users = readDemoUsers(storage);
  if (users.some((user) => user.email.toLowerCase() === normalizedEmail))
    throw new Error(
      "An account with this email already exists. Log in or use another email.",
    );
  if (password !== confirmPassword)
    throw new Error("Your passwords do not match yet.");
  const user = {
    id: `sf-user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: name.trim(),
    email: normalizedEmail,
    phone: phone.trim(),
    password,
    createdAt: new Date().toISOString(),
  };
  storage.setItem(USERS_KEY, JSON.stringify([...users, user]));
  return { id: user.id, name: user.name, email: user.email, phone: user.phone };
}

export function authenticateDemoUser(email, password, storage = localStorage) {
  const normalizedEmail = email.trim().toLowerCase();
  const user = readDemoUsers(storage).find(
    (item) =>
      item.email.toLowerCase() === normalizedEmail &&
      item.password === password,
  );
  return user
    ? {
        id: user.id,
        name: user.name,
        email: user.email,
        phone: user.phone || "",
      }
    : null;
}

export function saveCurrentDemoUser(user, storage = localStorage) {
  storage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
}

export function readCurrentDemoUser(storage = localStorage) {
  try {
    return JSON.parse(storage.getItem(CURRENT_USER_KEY) || "null");
  } catch {
    return null;
  }
}

export function logoutDemoUser(storage = localStorage) {
  storage.removeItem(CURRENT_USER_KEY);
}

export function updateDemoProfile(user, profile, storage = localStorage) {
  const email = profile.email.trim().toLowerCase();
  const users = readDemoUsers(storage);
  if (
    users.some(
      (item) => item.email.toLowerCase() === email && item.id !== user.id,
    )
  )
    throw new Error("That email is already used by another account.");
  const updated = {
    ...user,
    name: profile.name.trim(),
    email,
    phone: profile.phone.trim(),
  };
  storage.setItem(
    USERS_KEY,
    JSON.stringify(
      users.map((item) =>
        item.id === user.id ? { ...item, ...updated } : item,
      ),
    ),
  );
  saveCurrentDemoUser(updated, storage);
  return updated;
}
