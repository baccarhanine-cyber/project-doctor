import React, { useState } from 'react'

const AddPatient = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    phone: '',
    address: '',
    image: ''
  })

  const [successMessage, setSuccessMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Créer un nouveau patient compatible avec Patient.jsx
    const newPatient = {
      _id: `pat_${Date.now()}`,
      name: formData.name,
      age: formData.age,
      gender: formData.gender,
      phone: formData.phone,
      address: { line2: formData.address },
      image: formData.image || "https://via.placeholder.com/40"
    }

    if (onAdd) onAdd(newPatient)

    // Optionnel : sauvegarder dans localStorage
    const existingPatients = JSON.parse(localStorage.getItem('patients') || '[]')
    localStorage.setItem('patients', JSON.stringify([...existingPatients, newPatient]))

    setSuccessMessage('Patient added successfully!')

    // Reset form
    setFormData({
      name: '',
      age: '',
      gender: '',
      phone: '',
      address: '',
      image: ''
    })

    setTimeout(() => setSuccessMessage(''), 3000)
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Add Patient</h1>

      {successMessage && (
        <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
          {successMessage}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label>Name *</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required className="w-full border px-2 py-1 rounded"/>
            </div>
            <div>
              <label>Age *</label>
              <input type="number" name="age" value={formData.age} onChange={handleChange} required className="w-full border px-2 py-1 rounded"/>
            </div>
            <div>
              <label>Gender *</label>
              <select name="gender" value={formData.gender} onChange={handleChange} required className="w-full border px-2 py-1 rounded">
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label>Phone</label>
              <input type="text" name="phone" value={formData.phone} onChange={handleChange} className="w-full border px-2 py-1 rounded"/>
            </div>
            <div>
              <label>Address</label>
              <input type="text" name="address" value={formData.address} onChange={handleChange} className="w-full border px-2 py-1 rounded"/>
            </div>
            <div>
              <label>Image URL</label>
              <input type="text" name="image" value={formData.image} onChange={handleChange} className="w-full border px-2 py-1 rounded"/>
            </div>
          </div>

          <div className="flex gap-4">
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">Add Patient</button>
            <button type="button" onClick={() => setFormData({ name:'', age:'', gender:'', phone:'', address:'', image:'' })} className="bg-gray-300 px-6 py-2 rounded hover:bg-gray-400">Reset</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddPatient
