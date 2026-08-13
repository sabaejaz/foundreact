import { useState } from 'react'
import { supabase } from '../supabaseClient'

export default function Report({ user }) {
  const [itemType, setItemType] = useState('lost')
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')

    const { error } = await supabase.from('items').insert({
      item_type: itemType,
      name,
      category,
      description,
      location,
      user_id: user.id,
    })

    if (error) {
      setMessage('Error: ' + error.message)
    } else {
      setMessage('Item reported successfully!')
      setName('')
      setCategory('')
      setDescription('')
      setLocation('')
    }

    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-xl font-bold mb-4 text-purple-700">
          Report an Item
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setItemType('lost')}
              className={`flex-1 py-2 rounded-lg ${
                itemType === 'lost'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200'
              }`}
            >
              Lost
            </button>
            <button
              type="button"
              onClick={() => setItemType('found')}
              className={`flex-1 py-2 rounded-lg ${
                itemType === 'found'
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-200'
              }`}
            >
              Found
            </button>
          </div>

          <input
            type="text"
            placeholder="Item Name (e.g. Black Samsung Mobile)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            required
          />
          <input
            type="text"
            placeholder="Category (e.g. Mobile Phones)"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
            rows={3}
          />
          <input
            type="text"
            placeholder="Location (e.g. Saddar Metro Station)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full border rounded-lg px-3 py-2"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700"
          >
            {loading ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>

        {message && (
          <p className="text-sm text-center mt-4 text-gray-600">{message}</p>
        )}
      </div>
    </div>
  )
}