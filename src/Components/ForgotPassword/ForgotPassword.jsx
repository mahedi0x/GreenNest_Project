import React, { useContext, useRef, useEffect } from "react";
import { AuthContext } from "../../Provider/AuthProvider/AuthProvider";
import { useNavigate } from "react-router";
import { toast, ToastContainer, Bounce } from "react-toastify";

const ForgotPassword = () => {
  const { forgotPassword, email, setEmail } = useContext(AuthContext);
  const navigate = useNavigate();
  const emailRef = useRef(null);

  useEffect(() => {
    if (emailRef.current && email) {
      emailRef.current.value = email; // prefill with saved email
    }
  }, [email]);

  const handleForgetPass = (e) => {
    e.preventDefault();
    const enteredEmail = emailRef.current.value;

    if (!enteredEmail) {
      toast.error("Please enter your email address!");
      return;
    }

    forgotPassword(enteredEmail)
      .then(() => {
        toast.success("Password reset email sent! Check your inbox.");
        setTimeout(() => navigate("/login"), 2000);
      })
      .catch(() => {
        toast.error("Failed to send reset email. Please try again!");
      });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-50 via-white to-green-100 px-4">
      <div className="max-w-md w-full bg-white shadow-lg rounded-2xl p-8 border border-gray-200">
        <h2 className="text-3xl font-bold text-center text-[#2e4a33] mb-4">
          Forgot Password
        </h2>
        <p className="text-center font-sm mb-5 text-orange-600">Enter your Registered email address.</p>

        <form onSubmit={handleForgetPass}>
          <div className="mb-5">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              ref={emailRef}
              onChange={(e) => setEmail(e.target.value)} // keep context synced
              placeholder="example@email.com"
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#2e4a33] focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#2e4a33] text-white py-3 rounded-lg font-semibold hover:bg-[#243c29] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Send Reset Link
          </button>
        </form>

        <div className="text-center mt-6">
          <button
            onClick={() => navigate("/login")}
            className="text-[#2e4a33] hover:underline font-medium"
          >
            Back to Login
          </button>
        </div>

        <ToastContainer
          position="top-center"
          autoClose={4000}
          hideProgressBar={false}
          closeOnClick
          pauseOnHover
          draggable
          theme="light"
          transition={Bounce}
        />
      </div>
    </div>
  );
};

export default ForgotPassword;
