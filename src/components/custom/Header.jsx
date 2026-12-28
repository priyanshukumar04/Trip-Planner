import React from "react";
import axios from "axios";
import { useGoogleLogin } from "@react-oauth/google";

function Header() {
  const user = JSON.parse(localStorage.getItem("user"));

  const login = useGoogleLogin({
    onSuccess: (tokenInfo) => GetUserProfile(tokenInfo),
    onError: (error) => console.log(error),
  });

  const GetUserProfile = async (tokenInfo) => {
    const res = await axios.get(
      "https://www.googleapis.com/oauth2/v1/userinfo?access_token=" +
        tokenInfo.access_token,
      {
        headers: {
          Authorization: "Bearer " + tokenInfo.access_token,
          Accept: "application/json",
        },
      },
    );
    localStorage.setItem("user", JSON.stringify(res.data));
    window.location.reload();
  };

  const logout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  return (
    <div className="p-5 px-10 flex justify-between items-center w-full">
      <img src="/logo.svg" alt="logo" className="h-10" />

      {user ? (
        <div className="flex items-center gap-4">
          <a href="/my-trips">
            <button className="px-5 py-2 bg-orange-500 text-white font-medium rounded-full shadow-md hover:bg-orange-600 transition-all duration-300">
              My Trips
            </button>
          </a>
          <img
            src={user.picture}
            alt="profile"
            referrerPolicy="no-referrer"
            className="h-10 w-10 rounded-full border-2 border-white shadow-md"
          />
          <button
            onClick={logout}
            className="px-5 py-2 bg-orange-500 text-white font-medium rounded-full shadow-md hover:bg-orange-600 transition-all duration-300"
          >
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={() => login()}
          className="px-5 py-2 bg-orange-500 text-white font-medium rounded-full shadow-md hover:bg-orange-600 transition-all duration-300"
        >
          Sign In
        </button>
      )}
    </div>
  );
}

export default Header;
