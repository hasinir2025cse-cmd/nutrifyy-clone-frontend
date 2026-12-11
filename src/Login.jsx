import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import{useNavigate} from 'react-router-dom'

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password should be at least 6 characters')
})

function Login() {
  let navigate = useNavigate
  let {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(loginSchema)
  })

 async function onSubmit(userCred) {
    try{
      let response = await axios.post("http://localhost:3000/login",userCred)
      console.log(response.data)
      localStorage.setItem("Token",response.data.Token)
      alert(response.data.message)
      setTimeout(()=>{
        navigate("/home")
      },3000)
    }
     catch(err){
     console.log(err)
    
  }
}

  return (
    <main className="form-page">
      <h2>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="simple-form">
        <label>Email</label>
        <input type="email" placeholder="Enter your email" {...register('email')} />
        <p className="error">{errors.email?.message}</p>

        <label>Password</label>
        <input type="password" placeholder="Enter your password" {...register('password')} />
        <p className="error">{errors.password?.message}</p>

        <button type="submit">Login</button>
      </form>
    </main>
  )
}

export default Login
