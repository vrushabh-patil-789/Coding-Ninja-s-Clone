import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  { name: 'Rahul Sharma', role: 'SDE at Amazon', text: 'The structured approach and quality of mentors at Coding Ninjas helped me crack my dream job. Highly recommended!', image: 'https://i.pravatar.cc/150?u=rahul' },
  { name: 'Priya Patel', role: 'Frontend Developer', text: 'I transitioned from a non-tech background to a full-stack developer in just 6 months. The projects were incredibly helpful.', image: 'https://i.pravatar.cc/150?u=priya' },
  { name: 'Amit Singh', role: 'Software Engineer', text: 'Best platform for learning DSA. The community support and doubt resolution team are just phenomenal.', image: 'https://i.pravatar.cc/150?u=amit' }
];

export default function Testimonials() {
  return (
    <section className="px-6 py-20">
      <h2 className="text-4xl font-extrabold text-center mb-4">What Our Students Say</h2>
      <p className="text-gray-500 text-center max-w-xl mx-auto mb-16">Join thousands of successful alumni who have transformed their careers with us.</p>
      <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {testimonials.map((t, i) => (
          <div key={i} className="p-8 shadow-sm hover:shadow-xl transition-all duration-300 rounded-2xl bg-white border border-gray-100 relative mt-6">
            <div className="absolute -top-8 left-8">
              <img src={t.image} alt={t.name} className="w-16 h-16 rounded-full border-4 border-white shadow-lg object-cover" />
            </div>
            <FaQuoteLeft className="text-orange-100 text-4xl absolute top-6 right-8" />
            <p className="text-gray-600 mt-6 leading-relaxed italic relative z-10">"{t.text}"</p>
            <div className="mt-6 pt-4 border-t border-gray-50">
              <h4 className="font-bold text-gray-900">{t.name}</h4>
              <p className="text-sm text-primary font-medium">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}