export default function useAuth() {
  const login = () => {
    localStorage.setItem("token", "123");
  };

  const logout = () => {
    localStorage.removeItem("token");
  };

  return { login, logout };
}
