"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { postData } from "@/services/userService";

interface User {
  id: string;
  email: string;
  name?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on mount
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem("ecowave_user");
        const storedToken = localStorage.getItem("ecowave_token");
        
        if (storedUser && storedToken) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error("Error checking auth:", error);
        localStorage.removeItem("ecowave_user");
        localStorage.removeItem("ecowave_token");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      console.log("🔐 Attempting login...");
      
      // Call the actual API endpoint
      const response: any = await postData("/auth/login", {
        email,
        password,
      });

      console.log("📦 Login response:", response);

      // Handle different response structures
      if (response) {
        // Extract token and user data from response
        // Adjust these based on your actual API response structure
        const token = response.token || response.data?.token || response.accessToken;
        const userData = response.user || response.data?.user || {
          id: response.id || response.data?.id || "1",
          email: response.email || response.data?.email || email,
          name: response.name || response.data?.name || "Admin User",
        };

        if (token) {
          const user: User = {
            id: userData.id || "1",
            email: userData.email || email,
            name: userData.name || userData.email?.split("@")[0] || "Admin User",
          };

          // Store user and token
          localStorage.setItem("ecowave_user", JSON.stringify(user));
          localStorage.setItem("ecowave_token", token);
          
          setUser(user);
          console.log("✅ Login successful");
          return true;
        }
      }
      
      // If no token found, throw an error
      const errorMessage = "Invalid response from server. Please try again.";
      throw new Error(errorMessage);
    } catch (error: any) {
      console.error("Login error:", error);
      
      // Re-throw the error so the login page can handle it
      if (error?.response?.data?.message) {
        throw new Error(error.response.data.message);
      } else if (error?.message) {
        throw error;
      } else {
        throw new Error("Failed to login. Please check your credentials and try again.");
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("ecowave_user");
    localStorage.removeItem("ecowave_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

