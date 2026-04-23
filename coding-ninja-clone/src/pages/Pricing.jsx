export default function Pricing() {
  return (
    <div className="px-6 py-16 text-center">
      <h1 className="text-3xl font-bold mb-8">Pricing Plans</h1>
      <div className="grid md:grid-cols-3 gap-6">
        {["Basic", "Pro", "Premium"].map((plan, i) => (
          <div key={i} className="p-6 border rounded-xl shadow">
            <h2 className="text-xl font-semibold">{plan}</h2>
            <p className="text-2xl font-bold my-4">₹{(i+1)*1999}</p>
            <button className="bg-primary text-white px-4 py-2 rounded">Choose Plan</button>
          </div>
        ))}
      </div>
    </div>
  )
}