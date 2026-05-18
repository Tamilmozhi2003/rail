import { motion } from "framer-motion";
import { Calendar, User, ArrowRight } from "lucide-react";

const blogPosts = [
  {
    id: 1,
    title: "The Ultimate Guide to Ordering Food on Indian Trains",
    excerpt: "Learn how to use your PNR to get the best, hygienic, and hot meals delivered straight to your train seat without any hassle.",
    image: "https://wallpapers.com/images/hd/traditional-indian-food-in-flat-lay-photograph-l808i2de2j2bacdi.jpg",
    date: "May 15, 2026",
    author: "Rahul Sharma",
    category: "Guide"
  },
  {
    id: 2,
    title: "Top 10 South Indian Dishes You Must Try on Your Journey",
    excerpt: "From crispy Masala Dosa to piping hot Idlis, explore the finest South Indian delicacies you can order while traveling.",
    image: "https://www.kitchenherald.com/wp-content/uploads/2022/11/southfood.jpg",
    date: "May 10, 2026",
    author: "Priya Patel",
    category: "Food"
  },
  {
    id: 3,
    title: "How We Ensure 100% Food Safety and Hygiene",
    excerpt: "An inside look into our stringent quality checks, FSSAI restaurant partnerships, and premium packaging standards.",
    image: "https://tse3.mm.bing.net/th/id/OIP.I4G9k8JBYVYX7NEaMbdD9gHaE8?pid=Api&P=0&h=180",
    date: "May 02, 2026",
    author: "Tech Team",
    category: "Company"
  }
];

const Blog = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6">Our <span className="text-railway-red">Blog</span></h1>
          <p className="text-lg text-slate-400">
            Read the latest news, food guides, and stories from the Railway Foods team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div 
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-dark rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all hover:-translate-y-2 group flex flex-col h-full"
            >
              <div className="relative h-60 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 bg-gradient-primary px-3 py-1 rounded-md shadow-lg">
                  <span className="text-xs font-bold text-white uppercase">{post.category}</span>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-slate-400 mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} /> {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <User size={14} /> {post.author}
                  </div>
                </div>
                
                <h2 className="text-2xl font-poppins font-bold text-white mb-4 group-hover:text-railway-red transition-colors line-clamp-2">
                  {post.title}
                </h2>
                
                <p className="text-slate-400 mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>
                
                <button className="flex items-center gap-2 text-gold-accent hover:text-white transition-colors font-semibold mt-auto w-fit">
                  Read Article <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
