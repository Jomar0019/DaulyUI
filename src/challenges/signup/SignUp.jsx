const SignUp = () => {
  return (
    <div className="bg-black w-full h-screen flex justify-center items-center">
      <div className="flex bg-gray-100 w-11/12 h-3/5 lg:w-260 lg:h-180 rounded-4xl overflow-hidden lg:p-4 lg:gap-4">
        <div className="invisible lg:visible flex-1 rounded-2xl overflow-hidden">
          <img
            className="h-full w-full object-cover"
            src="https://images.pexels.com/photos/34796140/pexels-photo-34796140.jpeg"
            alt="door_image"
          />
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="">
            <h1 className="text-2xl">Create an account</h1>
            <h4 className="text-l my-4">
              Already have an account? <span className="underline">Log In</span>
            </h4>
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                className="flex-1 border text-sm rounded block px-3 py-2.5"
                placeholder="First Name"
              />
              <input
                type="text"
                className="flex-1 border text-sm rounded block px-3 py-2.5"
                placeholder="Last Name"
              />
            </div>
            <div className="mb-4">
              <input
                type="email"
                name="email"
                id="email"
                placeholder="Email"
                className="w-full border text-sm rounded block px-3 py-2.5"
              />
            </div>

            <div className="mb-4">
              <input
                type="password"
                placeholder="Input your password"
                className="border text-sm rounded block w-full px-3 py-2.5"
              />
            </div>
            <div className="flex gap-2 mb-4">
              <input type="checkbox" />
              <p className="text-sm">
                I agree to the{" "}
                <span className="underline cursor-pointer text-blue-900">
                  Terms & Conditions
                </span>
              </p>
            </div>

            <button className="w-full bg-black text-white py-2.5 rounded cursor-pointer mb-4">
              Create account
            </button>

            <div className="flex justify-center items-center gap-4 mb-4">
              <div className="grow border-t border-gray-300"></div>
              <span>Or</span>
              <div className="grow border-t border-gray-300"></div>
            </div>

            <div className="flex gap-4">
              <div className="flex-1 flex items-center justify-center gap-4 border rounded py-2.5 cursor-pointer">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/1200px-Google_%22G%22_logo.svg.png"
                  alt=""
                  className="w-6"
                />
                <p>Google</p>
              </div>
              <div className="flex-1 flex items-center justify-center gap-4 border rounded py-2.5 cursor-pointer">
                <img
                  src="https://www.freepnglogos.com/uploads/apple-logo-png/apple-logo-png-index-content-uploads-10.png"
                  alt=""
                  className="w-6"
                />
                <p>Apple</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUp;
