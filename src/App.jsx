import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation, Navigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import { Foods, MyTrack, AddDish, Users } from './Pages';
import './App.css';

const API = "https://nutrify-clone-backend.onrender.com/api";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("Token");
  const role = localStorage.getItem("role");
  const email = localStorage.getItem("email");

  function handleLogout() {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <Link to="/" className="brand"><span className="brand-badge">N+</span>Nutrify</Link>
      <nav className="nav-links">
        <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
        {token ? (
          <>
            <Link to="/foods" className={location.pathname === "/foods" ? "active" : ""}>Foods & Track</Link>
            <Link to="/mytrack" className={location.pathname === "/mytrack" ? "active" : ""}>My Track</Link>
            {role === "admin" && (
              <>
                <Link to="/add-dish" className={location.pathname === "/add-dish" ? "active" : ""}>Add Dish</Link>
                <Link to="/users" className={location.pathname === "/users" ? "active" : ""}>Users</Link>
              </>
            )}
            <span style={{ fontSize: "13px", fontWeight: 700, color: "#15803d" }}>{email}</span>
            <button onClick={handleLogout} className="logout-btn">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className={location.pathname === "/login" ? "active" : ""}>Login</Link>
            <Link to="/register" className={location.pathname === "/register" ? "active" : ""}>Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}

function Home() {
  const token = localStorage.getItem("Token");
  return (
    <main className="page-container">
      <section className="hero-banner">
        <div>
          <h1>Track Every Meal.<br />Master Your Nutrition.</h1>
          <p>Monitor daily calories, protein, carbs, and nutrients from Tamil Nadu & modern dishes in one smart dashboard.</p>
          <div className="hero-actions">
            <Link to={token ? "/foods" : "/register"} className="hero-btn-white">{token ? "Explore & Track Foods" : "Get Started Free"}</Link>
            <Link to={token ? "/mytrack" : "/login"} className="hero-btn-outline">{token ? "My Daily Track" : "Sign In"}</Link>
          </div>
        </div>
      </section>
      <section className="stats-grid">
        <div className="stat-box"><span>DAILY GOAL</span><h3>2,000 kcal</h3></div>
        <div className="stat-box"><span>MACROS</span><h3>Protein & Carbs</h3></div>
        <div className="stat-box"><span>DATABASE</span><h3>Tamil Nadu Foods</h3></div>
        <div className="stat-box"><span>HISTORY</span><h3>Date-wise Track</h3></div>
      </section>
    </main>
  );
}

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) });

  async function onSubmit(userCred) {
    try {
      const res = await axios.post(API + "/users/login", userCred);
      if (res.data.Token) {
        const token = res.data.Token;
        const payload = JSON.parse(atob(token.split('.')[1]));
        localStorage.setItem("Token", token);
        localStorage.setItem("userId", payload.id);
        localStorage.setItem("role", payload.role);
        localStorage.setItem("email", payload.email);
        alert(res.data.message);
        navigate("/foods");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Login Failed");
    }
  }

  return (
    <main className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to track your daily nutrition</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="hasini@example.com" {...register('email')} />
            <p className="error">{errors.email?.message}</p>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="********" {...register('password')} />
            <p className="error">{errors.password?.message}</p>
          </div>
          <button type="submit" className="primary-btn">Login to Nutrify</button>
        </form>
        <div className="auth-footer">No account? <Link to="/register">Register here</Link></div>
      </div>
    </main>
  );
}

const registerSchema = z.object({
  name: z.string().min(3, 'Min 3 characters'),
  Age: z.coerce.number().min(16, 'Min age 16'),
  email: z.string().email('Valid email required'),
  password: z.string().min(8, 'Min 8 characters'),
  height: z.coerce.number().min(50, 'Valid height in cm'),
  weight: z.coerce.number().min(20, 'Valid weight in kg'),
  role: z.enum(['user', 'admin'])
});

function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'user' }
  });

  async function onSubmit(data) {
    try {
      const res = await axios.post(API + "/users/register", data);
      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      console.error(error);
      alert("Registration Failed");
    }
  }

  return (
    <main className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Create Nutrify Account</h2>
          <p>Start your healthy diet journey</p>
        </div>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Full Name</label>
            <input placeholder="Hasini" {...register('name')} />
            <p className="error">{errors.name?.message}</p>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Age</label>
              <input type="number" placeholder="21" {...register('Age')} />
              <p className="error">{errors.Age?.message}</p>
            </div>
            <div className="form-group">
              <label>Role</label>
              <select {...register('role')}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="hasini@example.com" {...register('email')} />
            <p className="error">{errors.email?.message}</p>
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Min 8 chars" {...register('password')} />
            <p className="error">{errors.password?.message}</p>
          </div>
          <div className="form-grid">
            <div className="form-group">
              <label>Height (cm)</label>
              <input type="number" placeholder="165" {...register('height')} />
              <p className="error">{errors.height?.message}</p>
            </div>
            <div className="form-group">
              <label>Weight (kg)</label>
              <input type="number" placeholder="55" {...register('weight')} />
              <p className="error">{errors.weight?.message}</p>
            </div>
          </div>
          <button type="submit" className="primary-btn">Register Now</button>
        </form>
        <div className="auth-footer">Already registered? <Link to="/login">Login here</Link></div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/foods" element={<Foods />} />
          <Route path="/mytrack" element={<MyTrack />} />
          <Route path="/add-dish" element={<AddDish />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/users" element={<Users />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
