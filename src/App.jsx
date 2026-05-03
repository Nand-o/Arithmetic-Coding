import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-lg shadow-2xl p-8 text-center max-w-md">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">
          Arithmetic Coding
        </h1>
        <p className="text-gray-600 mb-8">
          Welcome to your React + Tailwind CSS project
        </p>
        <button
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition duration-200 ease-in-out transform hover:scale-105"
        >
          Count: {count}
        </button>
        <p className="text-gray-500 mt-6 text-sm">
          Ready to build your application!
        </p>
      </div>
    </div>
  )
}
