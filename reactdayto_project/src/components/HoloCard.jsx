import './HoloCard.css'
function HoloCard({ user }) {
  return (
    <article className="holo-card">
      <div className="holo-card-shine" />
      <img className="holo-card-avatar" src={user.image} alt={`${user.firstName} ${user.lastName}`} />
      <h2>{user.firstName} {user.lastName}</h2>
      <p className="holo-card-role">{user.company?.title || user.company?.department || 'User'}</p>
      <div className="holo-card-info">
        <p>{user.email}</p>
        <p>{user.phone}</p>
        <p>{user.address?.city}</p>
      </div>
    </article>
  )
}
export default HoloCard
