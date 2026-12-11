const products = [
  {
    name: 'Mascara',
    image: 'https://images.unsplash.com/photo-1631214540242-7a0a7a3a0f5b?w=500',
  },
  {
    name: 'Lipstick',
    image: 'https://images.unsplash.com/photo-1570088727237-68500d217455?auto=format&fit=crop&w=500&q=80',
  },
  {
    name: 'Eyeshadow',
    image: 'https://images.unsplash.com/photo-1512207576147-99bc3066b621?auto=format&fit=crop&w=500&q=80',
  }
]

function Product() {
  return (
    <main className="page">
      <h1>Our Products</h1>
      <section className="cards">
        {products.map((item) => (
          <article className="item-card" key={item.name}>
            <img src={item.image} alt={item.name} />
            <h2>{item.name}</h2>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Product
