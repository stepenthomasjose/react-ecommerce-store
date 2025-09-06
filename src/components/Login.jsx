import React, { useState } from "react";
import { IoClose } from "react-icons/io5";

const Login = ({ setShowLogin }) => {
  const [currState, setCurrState] = useState("Login");

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      {/* Modal */}
      <form className="bg-white w-[90%] sm:w-[400px] rounded-2xl shadow-lg p-8 relative">
        {/* Close Button */}
        <IoClose
          onClick={() => setShowLogin(false)}
          className="absolute top-4 right-4 text-gray-600 text-2xl cursor-pointer hover:text-red-500 transition"
        />

        {/* Heading */}
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {currState}
        </h1>

        {/* Input Fields */}
        <div className="flex flex-col gap-4">
          {currState === "SignUp" && (
            <input
              type="text"
              placeholder="Your Name"
              required
              className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          )}

          <input
            type="email"
            placeholder="Your Email"
            required
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />

          <input
            type="password"
            placeholder="Password"
            required
            className="border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-semibold transition"
        >
          {currState === "SignUp" ? "Create Account" : "Login"}
        </button>

        {/* Terms */}
        <div className="flex items-start gap-2 mt-4 text-sm text-gray-600">
          <input type="checkbox" required />
          <p>By continuing, I agree to the Terms of Use & Privacy Policy.</p>
        </div>

        {/* Toggle Login / Signup */}
        {currState === "Login" ? (
          <p className="text-center mt-6 text-sm text-gray-700">
            Create a new account?{" "}
            <span
              onClick={() => setCurrState("SignUp")}
              className="text-green-600 cursor-pointer font-semibold hover:underline"
            >
              Click here
            </span>
          </p>
        ) : (
          <p className="text-center mt-6 text-sm text-gray-700">
            Already have an account?{" "}
            <span
              onClick={() => setCurrState("Login")}
              className="text-green-600 cursor-pointer font-semibold hover:underline"
            >
              Login here
            </span>
          </p>
        )}
      </form>
    </div>
  );
};

export default Login;

