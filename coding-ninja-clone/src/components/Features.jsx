import { FaUserGraduate, FaProjectDiagram, FaBriefcase } from 'react-icons/fa';

export default function Features() {
  return (
    <section className="bg-white px-6 py-20 border-t border-gray-100">
      <h2 className="text-4xl font-extrabold text-center mb-4 text-gray-900">Why Choose Coding Ninjas</h2>
      <p className="text-gray-500 text-center max-w-xl mx-auto mb-16">Experience a unique learning environment tailored for your career growth and intellectual development.</p>
      
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto text-center">
        <div className="p-8 hover:-translate-y-2 transition-transform duration-300">
          <div className="w-20 h-20 mx-auto bg-orange-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm rotate-3 hover:rotate-0 transition-all">
            <FaUserGraduate className="text-4xl text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-3">1-on-1 Mentorship</h3>
          <p className="text-gray-600">Get personalized guidance from industry experts at top tech companies to clear your doubts instantly.</p>
        </div>
        <div className="p-8 hover:-translate-y-2 transition-transform duration-300">
          <div className="w-20 h-20 mx-auto bg-orange-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm -rotate-3 hover:rotate-0 transition-all">
            <FaProjectDiagram className="text-4xl text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Real-world Projects</h3>
          <p className="text-gray-600">Build a strong portfolio by developing industry-relevant projects that solve real-world problems.</p>
        </div>
        <div className="p-8 hover:-translate-y-2 transition-transform duration-300">
          <div className="w-20 h-20 mx-auto bg-orange-50 rounded-2xl flex items-center justify-center mb-6 shadow-sm rotate-3 hover:rotate-0 transition-all">
            <FaBriefcase className="text-4xl text-primary" />
          </div>
          <h3 className="text-2xl font-bold mb-3">Placement Support</h3>
          <p className="text-gray-600">Access our exclusive hiring portal with 500+ hiring partners and dedicated interview preparation.</p>
        </div>
      </div>
    </section>
  );
}