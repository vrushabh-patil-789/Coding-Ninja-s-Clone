import { FiClock, FiStar } from 'react-icons/fi';

const courses = [
  { title: 'Full Stack Web Development', price: '₹4999', desc: 'Master MERN stack from intermediate to advanced level.', level: 'Advanced', duration: '6 Months', rating: '4.8' },
  { title: 'Data Structures in C++', price: '₹3999', desc: 'Crack FAANG interviews with strong DSA fundamentals.', level: 'Intermediate', duration: '4 Months', rating: '4.9' },
  { title: 'Java Foundation Basics', price: '₹2999', desc: 'Core Java fundamentals for absolute beginners.', level: 'Beginner', duration: '3 Months', rating: '4.7' }
];

export default function Courses() {
  return (
    <section className="px-6 py-20 bg-gray-50/50">
      <h2 className="text-4xl font-extrabold text-center mb-4">Our Top Courses</h2>
      <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">Learn from the best to get the best jobs. Real-world projects, expert mentors, and guaranteed placement support.</p>
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {courses.map((course, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100 flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${course.level === 'Beginner' ? 'bg-green-100 text-green-700' : course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}`}>{course.level}</span>
              <div className="flex items-center text-sm font-semibold text-gray-700">
                <FiStar className="text-yellow-400 fill-current mr-1" />
                {course.rating}
              </div>
            </div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800 tracking-tight">{course.title}</h3>
            <p className="text-gray-600 mb-6 flex-1">{course.desc}</p>
            <div className="flex items-center text-sm text-gray-500 mb-6 w-full">
              <FiClock className="mr-2 text-primary" />
              <span>{course.duration}</span>
            </div>
            <div className="flex justify-between items-center mt-auto border-t border-gray-100 pt-5">
              <p className="text-3xl font-black text-gray-900">{course.price}</p>
              <button className="bg-orange-50 text-primary hover:bg-primary hover:text-white px-6 py-2.5 rounded-xl font-bold transition-all cursor-pointer">Enroll Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}