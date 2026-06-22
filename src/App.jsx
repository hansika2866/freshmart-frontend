import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(response => response.json())
      .then(data => {
        setProducts(data)
        setLoading(false)
      })
      .catch(error => {
        console.error("Error fetching data:", error)
        setLoading(false)
      })
  }, [])

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>🛒 FreshCart</h1>
        <p>Your Favorite Fresh Grocery Store</p>
      </header>

      {loading ? (
        <p style={styles.text}>Loading fresh items...</p>
      ) : (
        <div style={styles.grid}>
          {products.map(product => (
            <div key={product.id} style={styles.card}>
              <span style={styles.icon}>{product.icon}</span>
              <h3>{product.name}</h3>
              <p style={styles.category}>{product.category}</p>
              <p style={styles.price}>${product.price.toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    fontFamily: 'system-ui, sans-serif',
    backgroundColor: '#121212',
    color: '#ffffff',
    minHeight: '100vh',
    padding: '2rem'
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '2rem',
    maxWidth: '1000px',
    margin: '0 auto'
  },
  card: {
    backgroundColor: '#1e1e1e',
    padding: '1.5rem',
    borderRadius: '12px',
    textAlign: 'center',
    boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
    border: '1px solid #2a2a2a'
  },
  icon: {
    fontSize: '3rem',
    display: 'block',
    marginBottom: '0.5rem'
  },
  category: {
    color: '#888',
    fontSize: '0.9rem'
  },
  price: {
    color: '#4caf50',
    fontWeight: 'bold',
    fontSize: '1.2rem',
    marginTop: '0.5rem'
  },
  text: {
    textAlign: 'center'
  }
}

export default App