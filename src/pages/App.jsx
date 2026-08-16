import {API_BASE_URL} from "../constants.js";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function App() {
  const navigate = useNavigate();
  const handleLogout = async () => {
    try {
      const res = await axios.post(API_BASE_URL + "/logout", {}, { withCredentials: true });
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default App;