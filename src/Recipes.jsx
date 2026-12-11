const recipes = [
  {
    name: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500',
  },
  {
    name: 'Burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500',
  },
  {
    name: 'Pasta',
    image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500',
  }
]

function Recipes() {
  return (
    <main className="page">
      <h1>Our Recipes</h1>
      <section className="cards">
        {recipes.map((item) => (
          <article className="item-card" key={item.name}>
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Recipes
