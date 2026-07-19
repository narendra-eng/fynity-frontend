"use client";

import Cookies from "js-cookie";

export const useAuth = () => {

  const saveToken = (token: string) => {
    Cookies.set("token", token, {
      expires: 1,
      secure: false,
      sameSite: "strict",
    });
  };

  const getToken = () => {
    return Cookies.get("token");
  };

  const logout = () => {
    Cookies.remove("token");
  };

  return {
    saveToken,
    getToken,
    logout,
  };
};