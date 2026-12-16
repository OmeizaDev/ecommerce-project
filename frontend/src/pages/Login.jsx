import { useState } from "react"

const Login = () => {

  const [currentState, setCurrentState] = useState('Sign Up');

  const onSubmitHandler = async (e) => {
    e.preventDefault();
  }

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-900">
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="inter text-3xl">{currentState}</p>
      </div>
      {currentState === 'Login' ? '' : <input className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-primary rounded-lg text-sm" type="text" placeholder="Full Name" required />}
      <input className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-primary rounded-lg text-sm" type="email" placeholder="Email" required />
      <input className="w-full px-3 py-2 border border-gray-300 focus:outline-none focus:border-primary rounded-lg text-sm" type="password" placeholder="Password" required />
      <div className="w-full flex justify-between text-sm -mt-2">
        <p className="cursor-pointer">Forgot Password</p>
        {
          currentState === 'Login'
          ? <p onClick={()=>setCurrentState('Sign Up')} className="cursor-pointer">Create Account</p>
          : <p onClick={()=>setCurrentState('Login')} className="cursor-pointer">Login Here</p>
        }
      </div>
      <button className="bg-primary rounded-lg w-full text-white hover:scale-110 transition-all mt-3 cursor-pointer px-8 py-2 text-sm">{currentState}</button>
    </form>
  )
}

export default Login