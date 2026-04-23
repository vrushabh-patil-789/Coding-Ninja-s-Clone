import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12 border-b border-gray-800 pb-12 mb-8">
        <div className="md:col-span-1">
          <Link to="/">
            <h1 className="text-3xl font-extrabold text-primary mb-6 tracking-tight">Coding Ninjas</h1>
          </Link>
          <p className="text-gray-400 leading-relaxed mb-6">Empowering developers worldwide with world-class tech education and mentorship.</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-primary transition-colors text-white"><FaFacebook /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-primary transition-colors text-white"><FaTwitter /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-primary transition-colors text-white"><FaInstagram /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center hover:bg-primary transition-colors text-white"><FaLinkedin /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            <li><Link to="/courses" className="hover:text-white transition-colors">All Courses</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Hire from Us</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Resources</h4>
          <ul className="space-y-4 text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Interview Prep</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Practice Problems</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 text-white tracking-wide">Contact Us</h4>
          <p className="text-gray-400 mb-4">1-800-123-4567</p>
          <p className="text-gray-400 mb-4">contact@codingninjas.com</p>
          <p className="text-gray-400">123 Tech Park, Silicon Valley, CA 94043</p>
        </div>
      </div>
      
      <div className="text-center text-gray-500 text-sm px-6">
        <p>© 2026 Coding Ninjas Clone. Built for educational purposes.</p>
      </div>
    </footer>
  );
}