/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

const AUTH_USERS = [
  {
    role: "admin",
    name: "Admin",
    memberId: "admin",
    usernameHash: "c1c224b03cd9bc7b6a86d77f5dace40191766c485cd55dc48caf9ac873335d6f",
    passwordHash: "e86f78a8a3caf0b60d8e74e5942aa6d86dc150cd3c03338aef25b7d2d7e3acc7"
  },
  {
    role: "user",
    name: "User",
    memberId: null,
    usernameHash: "b512d97e7cbf97c273e4db073bbb547aa65a84589227f8f3d9e4a72b9372a24d",
    passwordHash: "3e7c19576488862816f13b512cacf3e4ba97dd97243ea0bd6a2ad1642d86ba72"
  }
];

async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const hashBuffer = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(hashBuffer))
    .map(byte => byte.toString(16).padStart(2, "0"))
    .join("");
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState(AUTH_USERS);

  async function login(role, password, memberIdOverride, memberNameOverride) {
    const passwordHash = await sha256(password);

    let matchedUser = null;

    if (role === "admin") {
      matchedUser = accounts.find(
        account => account.role === "admin" && account.passwordHash === passwordHash
      );
    }

    if (role === "user") {
      matchedUser = accounts.find(
        account =>
          account.role === "user" &&
          account.memberId === memberIdOverride &&
          account.passwordHash === passwordHash
      );

      if (!matchedUser) {
        matchedUser = accounts.find(
          account =>
            account.role === "user" &&
            account.memberId === null &&
            account.passwordHash === passwordHash
        );
      }
    }

    if (!matchedUser) {
      return { success: false, message: "Invalid role or password." };
    }

    const resolvedMemberId =
      matchedUser.role === "user"
        ? matchedUser.memberId || memberIdOverride || null
        : matchedUser.memberId || null;

    const resolvedName =
      matchedUser.role === "user" && matchedUser.memberId === null
        ? memberNameOverride || matchedUser.name
        : matchedUser.name;

    setUser({
      role: matchedUser.role,
      name: resolvedName,
      memberId: resolvedMemberId
    });

    return { success: true, role: matchedUser.role };
  }

  function logout() {
    setUser(null);
  }

  async function addUserAccount({ name, memberId, username, password }) {
    const usernameHash = await sha256(username.trim());
    const passwordHash = await sha256(password);

    const isDuplicate = accounts.some(
      account => account.usernameHash === usernameHash
    );

    if (isDuplicate) {
      return { success: false, message: "Username is already in use." };
    }

    setAccounts(current => [
      ...current,
      {
        role: "user",
        name: name.trim(),
        memberId,
        usernameHash,
        passwordHash
      }
    ]);

    return { success: true };
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, addUserAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
