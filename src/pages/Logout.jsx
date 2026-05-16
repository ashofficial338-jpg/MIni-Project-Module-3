import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

function Logout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Remove User
    localStorage.removeItem("currentUser");

    alert("Logout Successful");

    // Redirect Login Page
    navigate("/login");
  };

  return (
    <button
      onClick={handleLogout}
      className="cursor-pointer bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 rounded-2xl flex items-center gap-2 font-bold shadow-lg hover:scale-105 transition-all"
    >
      <LogOut size={20} />
      Logout
    </button>
  );
}

export default Logout;