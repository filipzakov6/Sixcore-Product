"use client";

export default function LogoutButton() {
  function logout() {
    localStorage.removeItem("token");
    window.location.href = "/login";
  }

  return (
    <button
      onClick={logout}
      className="text-blue-500 hover:text-blue-700 transition"
    >
      Logout
    </button>
  );
}