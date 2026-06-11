'use client'

import { useSearchParams, usePathname, useRouter } from 'next/navigation'
import { useRef } from 'react'
import Icon from '../components/Icon'

export default function Search({ placeholder }: { placeholder: string }) {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const { replace } = useRouter()
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  const handleSearch = (term: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = setTimeout(() => {
      const params = new URLSearchParams(searchParams)
      params.set('page', '1')
      if (term) {
        params.set('query', term)
      } else {
        params.delete('query')
      }
      replace(`${pathname}?${params.toString()}`)
    }, 300)
  }

  return (
    <div className="admin-search" style={{ position: 'relative', display: 'flex', flex: 1, flexShrink: 0 }}>
      <Icon name="search" />
      <input
        className="peer"
        style={{ width: '100%', paddingLeft: '3rem', background: 'transparent', border: 'none', color: 'white', outline: 'none' }}
        placeholder={placeholder}
        onChange={(e) => {
          handleSearch(e.target.value)
        }}
        defaultValue={searchParams.get('query')?.toString()}
      />
    </div>
  )
}
