import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaGithub,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-400 py-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-4">Udoy Kumar</h3>
          <p className="text-gray-400">
            I am a web developer specializing in modern web technologies. I love
            building beautiful and responsive websites.
          </p>
          <div className="flex gap-4 mt-4">
            <a href="#" className="hover:text-cyan-400 transition-colors">
              <FaFacebookF size={20} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              <FaTwitter size={20} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              <FaLinkedinIn size={20} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              <FaGithub size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li>
              <a href="#home" className="hover:text-cyan-400 transition-colors">
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-cyan-400 transition-colors"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-cyan-400 transition-colors"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-cyan-400 transition-colors"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Contact</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2">
              <FaEnvelope className="text-cyan-400" />
              <p className="hover:text-cyan-400 transition-colors">
                dev.webbyudoy@gmail.com
              </p>
            </li>
            <li className="flex items-center gap-2">
              <FaPhone className="text-cyan-400" />
              <a
                href="tel:+8801234567890"
                className="hover:text-cyan-400 transition-colors"
              >
                +880 1873009095
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter / Message */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Newsletter</h4>
          <p className="text-gray-400 mb-4">
            Subscribe to get the latest updates.
          </p>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Your Email"
              className="input input-bordered w-full bg-slate-800 border-slate-700 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
            />
            <button className="btn bg-gradient-to-r from-cyan-500 to-blue-500 border-none hover:from-cyan-600 hover:to-blue-600 text-white">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-700 mt-8 pt-6 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} Udoy Kumar. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;
