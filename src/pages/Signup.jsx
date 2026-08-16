import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { API_BASE_URL } from "../constants.js";
function Signup() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [emailID, setEmailID] = useState("");
  const [password, setPassword] = useState("");
const [error, setError] = useState(null);
  const handleSubmit = async(e) => {
    e.preventDefault();

    //API Logic

    const signupData = {
      firstName,
      lastName,
      emailID,
      password,
    };
    console.log(signupData);
try{
const res=await axios.post(API_BASE_URL+"/signup",signupData,{
  withCredentials: true,
})
console.log(res.data)

}catch(err){
  console.error(err)
  setError("An error occurred during signup");
  setTimeout(() => {
    setError(null)
  }, 5000);
  };}

  return (
    <div className="signup-page">
      <form className="signup-form" onSubmit={handleSubmit}>
        <h1>Create Account</h1>

        <div className="form-group">
          <label htmlFor="firstName">First Name</label>
          <input
            type="text"
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Enter your first name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastName">Last Name</label>
          <input
            type="text"
            id="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            placeholder="Enter your last name"
          />
        </div>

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

        <button type="submit">Sign Up</button>
    
        <Link style={{textAlign: "center"}} to="/login">Already have an account? Login</Link>

           <p>{error && error}</p>
      </form>
   
    </div>
  );
}

export default Signup;