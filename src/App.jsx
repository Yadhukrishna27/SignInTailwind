import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <div className="flex min-h-screen items-center justify-center bg-[#f8faff]">
      <div className="w-full max-w-sm rounded-xl bg-white p-8 shadow-md">
        

        
        <h2 className="mt-6 text-center text-2xl font-semibold text-gray-800">
          Welcome Back
        </h2>
        <p className="mt-1 text-center text-sm text-gray-500">
          Enter your credentials to access your account.
        </p>

        
        <form className="mt-6 space-y-4 ">
          <div>
            <label className="sr-only">Email</label>
            <div className="flex items-center rounded-lg border border-gray-300 px-3">
              
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12H8m8 0H8m0 0l-4 4m4-4l-4-4" />
              
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border-0 bg-transparent p-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="sr-only">Password</label>
            <div className="flex items-center rounded-lg border border-gray-300 px-3">
              
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full border-0 bg-transparent p-2 text-sm text-gray-700 placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-500 py-2 text-white hover:bg-blue-600 transition-colors"
          >
            Sign In
          </button>
        </form>

        
        <p className="mt-4 text-center text-sm text-gray-500">
          Forgot your password?{" "}
          <a href="#" className="text-blue-500 hover:underline">
            Reset Password
          </a>
        </p>
      </div>
    </div>
    </>
  )
}

export default App
