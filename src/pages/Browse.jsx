import { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'

export default function Browse() {
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('items')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error) setItems(data)
    setLoading(false)
  }

  const filteredItems = items.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-xl font-bold mb-4 text-purple-700">
          Browse Items
        </h1>

        <input
          type="text"
          placeholder="Search by item name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-4"
        />

        {loading && <p>Loading...</p>}

        {!loading && filteredItems.length === 0 && (
          <p className="text-gray-500">No items found.</p>
        )}

        <div className="space-y-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-lg shadow flex justify-between items-start"
            >
              <div>
                <h2 className="font-semibold">{item.name}</h2>
                <p className="text-sm text-gray-600">{item.category}</p>
                <p className="text-sm text-gray-500">{item.location}</p>
                <p className="text-sm mt-1">{item.description}</p>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  item.item_type === 'lost'
                    ? 'bg-red-100 text-red-600'
                    : 'bg-green-100 text-green-600'
                }`}
              >
                {item.item_type}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}