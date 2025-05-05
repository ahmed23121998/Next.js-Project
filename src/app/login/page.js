import React from 'react'
import { signIn } from '../auth'

function Login() {
  async function login(){
    "use server"
  await signIn("google",{redirectTo:"/user"})

  }
  return (
    <>
      <form action={login} className="flex flex-col items-center space-y-4 p-4 bg-gray-100 rounded shadow-md">
        <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
          SignUp
        </button>
      </form>
    </>
  )
}

export default Login