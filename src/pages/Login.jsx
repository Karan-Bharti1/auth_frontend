import { useState } from "react";
import { Link } from "react-router-dom";
import {API_BASE_URL} from "../constants.js";
import { useNavigate } from "react-router-dom";
import axios from "axios";
function Login() {
  const [emailID, setEmailID] = useState("");
  const [password, setPassword] = useState("");
  const [error,setError] = useState(null);
const navigate = useNavigate();
  const handleSubmit = async(e) => {
    e.preventDefault();

    const loginData = {
      emailID,
      password,
    };
try{
   const res=await axios.post(API_BASE_URL+"/login",loginData,{
  withCredentials: true,
})
console.log(res.data)
//dispatch the action to store user details in the user slice
navigate("/")
}catch(err){
  console.error(err)
  setError("An error occurred during login",err?.message);
  setTimeout(()=>{
setError(null)
  },2000)

}
  };

  return (
    <div className="signup-page">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h1>Login</h1>

        <div className="form-group">
          <label htmlFor="emailID">Email ID</label>
          <input
            type="email"
            id="emailID"
            value={emailID}
            onChange={(e) => setEmailID(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
          />
        </div>

        <button type="submit">Login</button>
        
        <Link style={{textAlign: "center"}}to="/signup">Don't have an account? Sign up</Link>
        <p>{error && error}</p>
      </form>
    </div>
  );
}

export default Login;