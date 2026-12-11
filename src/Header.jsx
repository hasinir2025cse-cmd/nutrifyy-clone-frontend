import { NavLink } from 'react-router-dom'
function Header() {
  return (
    <header className="site-header">
      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/recipes">Recipes</NavLink>
        <NavLink to="/register">Register</NavLink>
        <NavLink to="/login">Login</NavLink>
        <NavLink to="/photos">Photos</NavLink>
        <NavLink to="/users">Users</NavLink>
      </nav>
    </header>
  )
}
export default Header
