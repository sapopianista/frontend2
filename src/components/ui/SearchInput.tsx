import React from 'react'
import { Search } from 'lucide-react'

export default function SearchInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="search-input">
      <Search size={16} />
      <input {...props} />
    </label>
  )
}
