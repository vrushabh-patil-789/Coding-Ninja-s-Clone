export default function CoursesPage() {
  const courses = [
    { title: 'Full Stack Web Dev', price: '₹4999' },
    { title: 'DSA Mastery', price: '₹3999' },
    { title: 'Java Backend', price: '₹2999' },
    { title: 'React Frontend', price: '₹3499' }
  ]

  return (
    <div className="px-6 py-16">
      <h1 className="text-3xl font-bold mb-8">All Courses</h1>
      <div className="grid md:grid-cols-4 gap-6">
        {courses.map((c, i) => (
          <div key={i} className="p-6 shadow rounded-xl hover:scale-105 transition">
            <h2 className="font-semibold text-lg">{c.title}</h2>
            <p className="mt-2">{c.price}</p>
            <button className="mt-4 bg-primary text-white px-4 py-2 rounded">Enroll</button>
          </div>
        ))}
      </div>
    </div>
  )
}