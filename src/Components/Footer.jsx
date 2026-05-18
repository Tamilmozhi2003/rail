import { Train, Send } from "lucide-react";
import { Link } from "react-router-dom";

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
);

const Footer = () => {
  return (
    <footer className="bg-deep-navy pt-20 pb-10 border-t border-white/10 mt-auto relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-railway-red to-transparent opacity-50"></div>
      
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-gradient-primary rounded-xl">
                <Train className="text-white" size={24} />
              </div>
              <span className="text-2xl font-poppins font-bold text-white tracking-tight">
                Railway <span className="text-railway-red">Foods</span>
              </span>
            </div>
            <p className="text-slate-gray leading-relaxed">
              Premium food delivery right to your train seat. Enjoy hygienic, hot, and delicious meals from top restaurants on your journey.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-railway-red hover:text-white transition-all">
                <FacebookIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-railway-red hover:text-white transition-all">
                <TwitterIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-railway-red hover:text-white transition-all">
                <InstagramIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-railway-red hover:text-white transition-all">
                <YoutubeIcon />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-poppins font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link to="/" className="text-slate-gray hover:text-gold-accent transition-colors">Home</Link></li>
              <li><Link to="/restaurants" className="text-slate-gray hover:text-gold-accent transition-colors">Restaurants</Link></li>
              <li><Link to="/about" className="text-slate-gray hover:text-gold-accent transition-colors">About us</Link></li>
              <li><Link to="/blog" className="text-slate-gray hover:text-gold-accent transition-colors">Blog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-poppins font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/help-center" className="text-slate-gray hover:text-gold-accent transition-colors">Help Center</Link></li>
              <li><Link to="/orders" className="text-slate-gray hover:text-gold-accent transition-colors">Track Order</Link></li>
              <li><Link to="/help-center" className="text-slate-gray hover:text-gold-accent transition-colors">Cancellation Policy</Link></li>
              <li><Link to="/contact" className="text-slate-gray hover:text-gold-accent transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-poppins font-semibold text-lg mb-6">Subscribe</h4>
            <p className="text-slate-gray mb-4">Get special offers and updates delivered to your inbox.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-railway-red transition-colors"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center text-white hover:shadow-lg hover:shadow-railway-red/30 transition-all">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-gray text-sm">
            © {new Date().getFullYear()} Railway Foods. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link to="/help-center" className="text-slate-gray hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/help-center" className="text-slate-gray hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
