export default function Footer() {
  return (
    <footer className="bg-amazon-darkBlue text-white">
      {/* Back to Top */}
      <div className="bg-amazon-lightBlue py-4 text-center">
        <button className="text-sm hover:underline">
          Back to top
        </button>
      </div>

      {/* Main Footer Content */}
      <div className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Get to Know Us */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Get to Know Us</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">About Amazon</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Amazon Devices</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Amazon Science</a></li>
              </ul>
            </div>

            {/* Make Money with Us */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Make Money with Us</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Sell products on Amazon</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sell on Amazon Business</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sell apps on Amazon</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Become an Affiliate</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Advertise Your Products</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Self-Publish with Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Host an Amazon Hub</a></li>
              </ul>
            </div>

            {/* Amazon Payment Products */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Amazon Payment Products</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Amazon Business Card</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shop with Points</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Reload Your Balance</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Amazon Currency Converter</a></li>
              </ul>
            </div>

            {/* Let Us Help You */}
            <div>
              <h3 className="font-semibold text-lg mb-4">Let Us Help You</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li><a href="#" className="hover:text-white transition-colors">Amazon and COVID-19</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Your Account</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Your Orders</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Shipping Rates & Policies</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Returns & Replacements</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Manage Your Content and Devices</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Amazon Assistant</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-600">
        <div className="px-4 py-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="flex items-center space-x-4 mb-4 md:mb-0">
                <h1 className="text-2xl font-bold text-amazon-orange">amazon</h1>
                <div className="flex items-center space-x-2 text-sm">
                  <span>🇺🇸</span>
                  <span>English</span>
                </div>
              </div>
              <div className="flex flex-wrap justify-center md:justify-end space-x-4 text-sm text-gray-300">
                <a href="#" className="hover:text-white transition-colors">Australia</a>
                <a href="#" className="hover:text-white transition-colors">Brazil</a>
                <a href="#" className="hover:text-white transition-colors">Canada</a>
                <a href="#" className="hover:text-white transition-colors">China</a>
                <a href="#" className="hover:text-white transition-colors">France</a>
                <a href="#" className="hover:text-white transition-colors">Germany</a>
                <a href="#" className="hover:text-white transition-colors">India</a>
                <a href="#" className="hover:text-white transition-colors">Italy</a>
                <a href="#" className="hover:text-white transition-colors">Japan</a>
                <a href="#" className="hover:text-white transition-colors">Mexico</a>
                <a href="#" className="hover:text-white transition-colors">Netherlands</a>
                <a href="#" className="hover:text-white transition-colors">Poland</a>
                <a href="#" className="hover:text-white transition-colors">Singapore</a>
                <a href="#" className="hover:text-white transition-colors">Spain</a>
                <a href="#" className="hover:text-white transition-colors">Turkey</a>
                <a href="#" className="hover:text-white transition-colors">UAE</a>
                <a href="#" className="hover:text-white transition-colors">United Kingdom</a>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-600 text-center text-sm text-gray-400">
              <p>&copy; 1996-2024, Amazon.com, Inc. or its affiliates</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
