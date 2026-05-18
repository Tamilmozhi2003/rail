import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Train, Mail, Lock, Eye, EyeOff, User, Phone, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center pt-24 pb-12 px-6 relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-accent/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-railway-red/10 rounded-full blur-[120px] -z-10" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl glass-dark p-8 rounded-[2.5rem] border border-white/10 shadow-2xl relative"
      >
        <div className="text-center mb-8">
          <div className="inline-block p-3 bg-gradient-primary rounded-2xl shadow-lg mb-4">
            <Train className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-poppins font-bold text-white mb-2">Create an Account</h1>
          <p className="text-slate-400">Join Railway Foods to get fresh food delivered to your seat.</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="text" 
                  required
                  placeholder="John Doe" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-railway-red transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                <input 
                  type="tel" 
                  required
                  placeholder="+91 98765 43210" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-railway-red transition-colors"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                type="email" 
                required
                placeholder="you@example.com" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-railway-red transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                type={showPassword ? "text" : "password"} 
                required
                placeholder="Create a strong password" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-12 text-white focus:outline-none focus:border-railway-red transition-colors"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-start gap-3 pt-2">
            <input type="checkbox" id="terms" required className="w-4 h-4 mt-1 rounded bg-white/5 border-white/10 accent-railway-red" />
            <label htmlFor="terms" className="text-sm text-slate-400">
              I agree to the <a href="#" className="text-railway-red hover:underline">Terms of Service</a> and <a href="#" className="text-railway-red hover:underline">Privacy Policy</a>
            </label>
          </div>

          <button type="submit" className="w-full bg-gradient-primary py-4 rounded-2xl font-bold text-white shadow-lg hover:shadow-railway-red/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
            Create Account <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-slate-400">
            Already have an account? <Link to="/login" className="text-white font-bold hover:text-railway-red transition-colors">Log in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Signup;
