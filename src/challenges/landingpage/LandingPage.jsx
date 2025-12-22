
const LandingPage = () => {
  return (
    <div>

        {/* Navigation Bar  */}
        <nav className="flex justify-between items-center w-full h-17.5 px-40 bg-black text-white">
            <div className="flex items-center gap-6">
                <p className="bg-gray-100 p-3 font-bold rounded text-black/50">Logo</p>
                <h2 className="font-bold text-2xl">Smart Watch</h2>
            </div>
            <div>
                <ul className="flex gap-12 items-center">
                    <li>
                        <a href="#">Home</a>
                    </li>
                    <li>
                        <a href="#">Products</a>
                    </li>
                    <li>
                        <a href="#">Services</a>
                    </li>
                    <li>
                        <a href="#">Blog</a>
                    </li>
                    <li>
                        <a href="#">Contact Us</a>
                    </li>
                    <li className="bg-[#97fc00] text-black py-2 px-3 font-semibold">
                        <a href="#">Pre-order - $150</a>
                    </li>
                </ul>
            </div>
        </nav>


        {/* Hero  */}
        <div className="bg-black w-full h-screen flex flex-col justify-center items-center gap-6">
            <h2 className="text-[#97fc00] text-4xl font-bold">Smart Watch</h2>
            <h1 className="text-6xl font-bold text-white">Light Pro</h1>
            <div className="w-full h-180 bg-gray-300 flex items-center justify-center text-4xl">Watches background</div>
        </div>
      
    </div>
  )
}

export default LandingPage
