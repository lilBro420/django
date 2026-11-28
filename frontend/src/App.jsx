import { useState, useEffect } from 'react'

function App() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [status, setStatus] = useState('Verificando conexión...')
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', category: '' })
  const [newCategory, setNewCategory] = useState('')

  const API_BASE = 'http://localhost:8000/api'

  useEffect(() => {
    fetchProducts()
    fetchCategories()
  }, [])

  const fetchProducts = async () => {
    try {
      const res = await fetch(`${API_BASE}/products/`)
      if (res.ok) {
        const data = await res.json()
        setProducts(data)
        setStatus('Conectado al Backend (Django + MySQL)')
      } else {
        setStatus(`Error de respuesta: ${res.status}`)
      }
    } catch (err) {
      setStatus('No se pudo conectar al Backend. ¿Está corriendo en :8000?')
    }
  }

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${API_BASE}/categories/`)
      if (res.ok) {
        const data = await res.json()
        setCategories(data)
      }
    } catch (err) {
      console.error(err)
    }
  }

  const handleAddCategory = async (e) => {
    e.preventDefault()
    if (!newCategory.trim()) return
    try {
      const res = await fetch(`${API_BASE}/categories/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newCategory }),
      })
      if (res.ok) {
        setNewCategory('')
        fetchCategories()
      }
    } catch (err) {
      alert('Error al agregar categoría: ' + err.message)
    }
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    if (!newProduct.name || !newProduct.price || !newProduct.category) {
      alert('Completa los campos obligatorios (nombre, precio, categoría)')
      return
    }
    try {
      const res = await fetch(`${API_BASE}/products/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newProduct.name,
          description: newProduct.description,
          price: parseFloat(newProduct.price),
          category: parseInt(newProduct.category),
          is_active: true,
        }),
      })
      if (res.ok) {
        setNewProduct({ name: '', price: '', description: '', category: '' })
        fetchProducts()
      } else {
        const errData = await res.json()
        alert('Error: ' + JSON.stringify(errData))
      }
    } catch (err) {
      alert('Error al agregar producto: ' + err.message)
    }
  }

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px' }}>
      <header style={{ borderBottom: '2px solid #e2e8f0', paddingBottom: '20px', marginBottom: '30px' }}>
        <h1 style={{ margin: 0, color: '#1e293b' }}>🐳 Tienda Online - Orquestada con Docker</h1>
        <p style={{ margin: '8px 0 0 0', color: '#64748b' }}>React (Vite) + Django REST + MySQL 8</p>
        <div style={{
          marginTop: '12px',
          display: 'inline-block',
          padding: '6px 14px',
          borderRadius: '20px',
          fontSize: '0.875rem',
          fontWeight: 600,
          backgroundColor: status.includes('Conectado') ? '#dcfce7' : '#fee2e2',
          color: status.includes('Conectado') ? '#166534' : '#991b1b',
        }}>
          {status}
        </div>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {/* Formularios */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginTop: 0 }}>Crear Categoría</h3>
            <form onSubmit={handleAddCategory} style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="Nombre de categoría"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                style={{ flex: 1, padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              <button type="submit" style={{ padding: '8px 16px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
                +
              </button>
            </form>
          </div>

          <div style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
            <h3 style={{ marginTop: 0 }}>Nuevo Producto</h3>
            <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input
                type="text"
                placeholder="Nombre del producto"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              <input
                type="number"
                step="0.01"
                placeholder="Precio ($)"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              />
              <textarea
                placeholder="Descripción"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1', resize: 'vertical' }}
              />
              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              >
                <option value="">-- Seleccionar Categoría --</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <button type="submit" style={{ padding: '10px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 600 }}>
                Guardar Producto
              </button>
            </form>
          </div>
        </section>

        {/* Lista de productos */}
        <section style={{ background: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
          <h3 style={{ marginTop: 0 }}>Listado de Productos ({products.length})</h3>
          {products.length === 0 ? (
            <p style={{ color: '#94a3b8' }}>No hay productos registrados aún en MySQL.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {products.map((p) => (
                <div key={p.id} style={{ border: '1px solid #e2e8f0', borderRadius: '8px', padding: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h4 style={{ margin: 0, color: '#0f172a' }}>{p.name}</h4>
                    <span style={{ fontWeight: 700, color: '#059669' }}>${p.price}</span>
                  </div>
                  <p style={{ margin: '6px 0', fontSize: '0.9rem', color: '#64748b' }}>{p.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}

export default App
