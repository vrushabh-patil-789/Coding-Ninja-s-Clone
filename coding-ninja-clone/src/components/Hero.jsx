export default function Hero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 py-12 md:py-20 bg-gradient-to-r from-orange-50/50 to-white min-h-[85vh] w-full overflow-hidden gap-12 max-w-7xl mx-auto rounded-3xl my-6">
      
      {/* Left Side: Content */}
      <div className="flex-1 max-w-2xl z-10 md:pl-10">
        <h2 className="text-5xl md:text-7xl font-black text-gray-900 mb-6 leading-[1.1] tracking-tight">
          Learn Coding the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Smart Way</span>
        </h2>
        <p className="text-xl text-gray-600 mb-10 leading-relaxed font-medium">
          Build real-world projects, get 1-on-1 mentorship, and become job-ready. 
          Start your journey into full-stack development today with 0 upfront fee.
        </p>
        <div className="flex flex-wrap gap-4">
          <button className="bg-primary text-white px-8 py-4 rounded-xl font-bold shadow-xl shadow-orange-500/30 hover:bg-orange-600 hover:-translate-y-1 active:translate-y-0 transition-all text-lg cursor-pointer">
            Explore Courses
          </button>
          <button className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-xl font-bold shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-lg cursor-pointer">
            Try for Free
          </button>
        </div>
        <div className="mt-12 flex items-center gap-4 text-sm font-semibold text-gray-600">
          <div className="flex -space-x-3">
            <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=11" alt="Student" />
            <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=12" alt="Student" />
            <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/150?img=13" alt="Student" />
            <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs">+10k</div>
          </div>
          <p>Trusted by learners worldwide</p>
        </div>
      </div>

      {/* Right Side: Image Container */}
      <div className="flex-1 w-full h-[400px] md:h-[600px] relative mt-10 md:mt-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-orange-400/20 to-transparent rounded-3xl z-10 pointer-events-none"></div>
        <img 
          src="./spacebg.jpg" 
          alt="Coding Bootcamp" 
          className="w-full h-full object-cover rounded-3xl shadow-2xl relative z-0"
        />
        
        {/* Subtle decorative glow */}
        <div className="absolute -z-10 inset-0 bg-primary/20 blur-[100px] rounded-full transform translate-x-10 translate-y-10"></div>
        
        {/* Floating Element */}
        <div className="absolute top-10 -left-6 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce shadow-orange-500/10 z-20">
          <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-xl">✓</div>
          <div>
            <p className="text-sm font-bold text-gray-900">Job Guarantee</p>
            <p className="text-xs text-gray-500">or 100% refund</p>
          </div>
        </div>
      </div>

    </section>
  );
}