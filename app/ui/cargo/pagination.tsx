'use client'

import Icon from '../../components/Icon'
import { usePathname, useSearchParams, useRouter } from 'next/navigation'

export default function Pagination({ totalPages }: { totalPages: number }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const currentPage = Number(searchParams.get('page')) || 1

  const createPageURL = (pageNumber: number | string) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', pageNumber.toString())
    return `${pathname}?${params.toString()}`
  }

  if (totalPages === 0) {
    return null
  }

  const pageItems = (() => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, index) => index + 1)
    }

    if (currentPage <= 3) {
      return [1, 2, 3, 'ellipsis', totalPages]
    }

    if (currentPage >= totalPages - 2) {
      return [1, 'ellipsis', totalPages - 2, totalPages - 1, totalPages]
    }

    return [1, 'ellipsis-start', currentPage, 'ellipsis-end', totalPages]
  })()

  return (
    <div className="pagination-bar">
      <div className="pagination-actions">
        <button
          type="button"
          className="pagination-button pagination-nav"
          onClick={() => router.push(createPageURL(currentPage - 1))}
          disabled={currentPage <= 1}
          aria-label="Previous page"
        >
          <Icon name="chevron-left" />
        </button>
        {pageItems.map((item, index) => (
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              className={`pagination-button pagination-number ${currentPage === item ? 'active' : ''}`}
              onClick={() => router.push(createPageURL(item))}
              aria-current={currentPage === item ? 'page' : undefined}
            >
              {item}
            </button>
          ) : (
            <span key={`${item}-${index}`} className="pagination-ellipsis" aria-hidden="true">
              ...
            </span>
          )
        ))}
        <button
          type="button"
          className="pagination-button pagination-nav"
          onClick={() => router.push(createPageURL(currentPage + 1))}
          disabled={currentPage >= totalPages}
          aria-label="Next page"
        >
          <Icon name="chevron-right" />
        </button>
      </div>
    </div>
  )
}
