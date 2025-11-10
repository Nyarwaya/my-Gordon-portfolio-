  function Signup() {
  return (
    <div className="flex self-center items-center w-full justify-center min-h-screen bg-linear-to-r from-blue-500 to-indigo-600">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-sm">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-6">
          Sign Up
        </h1>

        <form className=" flex flex-col space-y-4 ">
          <input
            type="email"
            name="Email"
            placeholder="Enter your email"
            className="border border-gray-300 rounded-lg  px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            name="Password"
            placeholder="Enter your password"
            className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white py-2 rounded-lg font-semibold hover:bg-blue-600 transition duration-300"
          >
            Create Account
          </button>
        </form>

        <p className="text-sm text-gray-600 text-center mt-4">
          Already have an account?{" "}
          <a href="#" className="text-blue-500 hover:underline">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}

export default Signup;
