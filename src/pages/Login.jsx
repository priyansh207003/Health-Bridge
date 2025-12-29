import React, { useState } from "react";

const Login = () => {
  const [state, setState] = useState("Login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  const onSubmission = async (event) => {
    event.preventDefault();
  };

  return (
    <form 
      onSubmit={onSubmission}
      className="min-h-[80vh] flex items-center justify-center px-4"
    >
      <div className="flex flex-col gap-4 w-full max-w-md p-6 sm:p-8 border rounded-xl text-zinc-800 text-sm shadow-lg bg-white">
        
        {/* Heading */}
        <p className="text-2xl font-semibold text-center">
          {state === "Sign-up" ? "Create Account" : "Login"}
        </p>
        <p className="text-center text-zinc-600 text-sm">
          Please {state === "Sign-up" ? "sign up" : "log in"} to book an appointment
        </p>

        {/* Full Name (only for Sign-up) */}
        {state === "Sign-up" && (
          <div className="w-full">
            <p className="mb-1">Full Name</p>
            <input 
              className="border border-zinc-400 w-full p-2 rounded-md focus:outline-none focus:border-green-500"
              type="text"
              onChange={(e) => setName(e.target.value)}
              value={name}
              required
            />
          </div>
        )}

        {/* Email */}
        <div className="w-full">
          <p className="mb-1">Email</p>
          <input 
            className="border border-zinc-400 w-full p-2 rounded-md focus:outline-none focus:border-green-500"
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            required
          />
        </div>

        {/* Password */}
        <div className="w-full">
          <p className="mb-1">Password</p>
          <input 
            className="border border-zinc-400 w-full p-2 rounded-md focus:outline-none focus:border-green-500"
            type="password"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
            required
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit"
          className="bg-green-500 hover:bg-green-600 transition text-white w-full py-2 rounded-md text-base"
        >
          {state === "Sign-up" ? "Create Account" : "Login"}
        </button>

        {/* Switch between Login & Sign-up */}
        {state === "Sign-up" ? (
          <p className="text-center text-sm">
            Already have an account?{" "}
            <span 
              onClick={() => setState("Login")} 
              className="text-blue-700 underline cursor-pointer"
            >
              Login here
            </span>
          </p>
        ) : (
          <p className="text-center text-sm">
            Create a new account?{" "}
            <span 
              onClick={() => setState("Sign-up")} 
              className="text-blue-700 underline cursor-pointer"
            >
              Click here
            </span>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
