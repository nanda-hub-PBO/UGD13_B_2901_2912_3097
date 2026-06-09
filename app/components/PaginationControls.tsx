import Icon from './Icon'

interface PaginationControlsProps {
  currentPage: number
  totalPages: number
  totalItems: number
  onPageChange: (page: number) => void
}

export default function PaginationControls({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}: PaginationControlsProps) {
  if (totalItems === 0) {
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
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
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
              onClick={() => onPageChange(item)}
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
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
        >
          <Icon name="chevron-right" />
        </button>
      </div>
    </div>
  )
}
