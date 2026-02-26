// src/context/AuthContext.jsx
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // {name, role}

  const loginAsUser = (name) => setUser({ name, role: "user" });
  const loginAsAdmin = (name) => setUser({ name, role: "admin" });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, loginAsUser, loginAsAdmin, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
