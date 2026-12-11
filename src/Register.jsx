import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const registerSchema = z.object({
  name: z.string().min(4, 'Name should be at least 4 characters'),
  email: z.string().email('Enter a valid email address'),
  age: z.coerce.number().min(1, 'Enter your age').max(100, 'Enter a valid age'),
  password: z.string().min(6, 'Password should be at least 6 characters')
})

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(registerSchema)
  })

  function onSubmit(data) {
    alert('Registration successful!')
    console.log(data)
  }

  return (
    <main className="form-page">
      <h2>Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="simple-form">
        <label>Name</label>
        <input type="text" placeholder="Enter your name" {...register('name')} />
        <p className="error">{errors.name?.message}</p>

        <label>Email</label>
        <input type="email" placeholder="Enter your email" {...register('email')} />
        <p className="error">{errors.email?.message}</p>

        <label>Age</label>
        <input type="number" placeholder="Enter your age" {...register('age')} />
        <p className="error">{errors.age?.message}</p>

        <label>Password</label>
        <input type="password" placeholder="Enter your password" {...register('password')} />
        <p className="error">{errors.password?.message}</p>

        <button type="submit">Submit</button>
      </form>
    </main>
  )
}

export default Register
