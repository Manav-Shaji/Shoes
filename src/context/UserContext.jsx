/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

const UserContext = createContext(null);
export function UserProvider({ children }) {
  const [user, setUser] = useState(null);
  const [accounts, setAccounts] = useState([]);
  const registerUser = (profile, password) => {
    const email = profile.email.toLowerCase().trim();
    const alreadyExists = accounts.find(
      (account) => account.profile.email === email,
    );
    if (alreadyExists) {
      return false;
    }
    const newUser = {
      ...profile,
      email: email,
    };
    setAccounts([...accounts, { profile: newUser, password: password }]);
    setUser(newUser);
    return true;
  };
  const loginUser = (email, password) => {
    const account = accounts.find(
      (account) =>
        account.profile.email === email.toLowerCase().trim() &&
        account.password === password,
    );
    if (!account) {
      return false;
    }
    setUser(account.profile);
    return true;
  };
  const logoutUser = () => {
    setUser(null);
  };
  return (
    <UserContext.Provider value={{ user, registerUser, loginUser, logoutUser }}>
      {children}
    </UserContext.Provider>
  );
}
export function useUser() {
  return useContext(UserContext);
}
