const Checkout = () => {
  return (
    <div className="w-full h-screen bg-black flex justify-center items-center">
      <div className="flex bg-gray-100 w-120 h-150 lg:w-260 lg:h-180 rounded-md overflow-hidden">
        <div className="lg:flex-1 flex justify-center items-center p-6">
          <div>
            <h2 className="mb-4 text-xl font-semibold">Payment Details</h2>
            <div className="mb-4">
              <label className="block mb-1 text-sm">Name on the Card</label>
              <input type="text" name="" id="" className="px-4 py-3 border-2 rounded w-full"/>
            </div>
            <div className="mb-4">
              <label className="block mb-1 text-sm">Card Number</label>
              <input type="text" name="" id="" className="px-4 py-3 border-2 rounded w-full" />
            </div>
            <div className="flex gap-6 mb-4">
              <div>
                <label className="block mb-1 text-sm">Expire Date</label>
                <input type="month" name="" id="" className="px-4 py-3 border-2 rounded " />
              </div>
              <div>
                <label className="block mb-1 text-sm">CVV</label>
                <input type="password" name="" id="" className="px-4 py-3 border-2 rounded "/>
              </div>
            </div>

            <div className="mb-2">
              <label class="inline-flex items-center cursor-pointer">
                <input type="checkbox" class="sr-only peer" />
                <div class="relative w-9 h-5 bg-gray-300 dark:peer-focus:ring-brand-soft rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-buffer after:content-[''] after:absolute after:top-0.5 after:start-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-400"></div>
                <span class="ml-3 text-sm">Save my card details</span>
              </label>
            </div>

            <div className="flex justify-between mb-4 text-xl">
              <p>Total: </p>
              <p className="font-semibold">100.00 $</p>
            </div>

            <button className="px-4 py-2 bg-blue-500 w-full rounded text-white cursor-pointer font-semibold">Pay Now</button>
          </div>
        </div>
        <div className="invisible lg:visible flex-1 flex items-center justify-center bg-gray-400">
          <img
            className="w-110 object-contain"
            src="https://www.mayabank.ph/wp-content/uploads/2025/04/credit-card-banner-image.png"
            alt=""
          />
        </div>
      </div>
    </div>
  );
};

export default Checkout;
