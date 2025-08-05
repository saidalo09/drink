import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './drink.css'

export const Drink = () => {
  const [data, setData] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [editingItem, setEditingItem] = useState(null)
  const [form, setForm] = useState({ name: '', gram: '', price: '' })

  useEffect(() => {
    axios.get('https://68919500447ff4f11fbcf683.mockapi.io/drink')
      .then((res) => setData(res.data))
      .catch((err) => console.error('Error fetching data:', err))
  }, [])

  const handleDelete = (id) => {
    setData(data.filter(item => item.id !== id))
  }

  const handleEdit = (item) => {
    setEditingItem(item)
    setForm({ name: item.name, gram: item.gram, price: item.price })
  }

  const handleSave = () => {
    const updated = data.map(item =>
      item.id === editingItem.id ? { ...item, ...form } : item
    )
    setData(updated)
    setEditingItem(null)
  }

  const handleCancel = () => {
    setEditingItem(null)
  }

  const filteredData = data.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="page-wrapper">
      <div className="top-bar">
        <input
          type="text"
          placeholder="Search drinks..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="add-btn">Add New</button>
      </div>

      <div className="drink-container">
        {filteredData.map((value) => (
          <div key={value.id} className="drink-card">
            <img src={value.avatar} alt={value.name} className="drink-image" />
            <div className="drink-info">
              <h1>{value.name}</h1>
              <p>Gram: {value.gram}</p>
              <p>Price: ${value.price}</p>
              <div className="button-group">
                <button className="edit-btn" onClick={() => handleEdit(value)}>Edit</button>
                <button className="delete-btn" onClick={() => handleDelete(value.id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editingItem && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Drink</h2>
            <label>Name:</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <label>Gram:</label>
            <input
              type="number"
              value={form.gram}
              onChange={(e) => setForm({ ...form, gram: e.target.value })}
            />
            <label>Price:</label>
            <input
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
            />
            <div className="modal-buttons">
              <button className="save-btn" onClick={handleSave}>Save</button>
              <button className="cancel-btn" onClick={handleCancel}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
