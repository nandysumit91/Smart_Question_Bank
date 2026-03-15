import { createContext, useState, useEffect } from "react";
import { useUser } from "@clerk/clerk-react";
import { predefinedUsers } from "../assets/assets";
import { useNavigate } from 'react-router-dom';

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();
  const { user, isLoaded } = useUser();
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isLoaded) {
      if (user?.primaryEmailAddress) {
        const email = user.primaryEmailAddress.emailAddress;

        if (predefinedUsers.teachers.includes(email)) {
          setRole("teacher");
          console.log("🧑‍🏫 Role set to teacher");
        } else if (predefinedUsers.moderators.includes(email)) {
          setRole("moderator");
          console.log("🛡️ Role set to moderator");
          navigate("/admin");
        } else {
          console.log("❌ No matching role found");
          navigate('/request-access');
        }
      }
      setLoading(false);
    }
  }, [isLoaded, user]);

  const value = {
    user,
    role,
    loading, // ✅ expose loading to handle protected routes
  };

  return (
    <AppContext.Provider value={value}>
      {!loading && children}
    </AppContext.Provider>
  );
};
