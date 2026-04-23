export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-[80vh]">
      <div className="p-8 shadow rounded-xl w-full max-w-sm">
        <h2 className="text-2xl font-bold mb-6">Login</h2>
        <input type="email" placeholder="Email" className="w-full mb-4 p-2 border rounded" />
        <input type="password" placeholder="Password" className="w-full mb-4 p-2 border rounded" />
        <button className="w-full bg-primary text-white py-2 rounded">Login</button>
      </div>
    </div>
  )
}