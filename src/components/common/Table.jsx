import React, { useState, useRef, useEffect } from 'react';
import StatusBadge from './StatusBadge';

const Table = ({
  // Core props
  columns,
  data,
  onRowClick,
  actions,

  // Status props
  loading = false,
  emptyMessage = 'No data available',
  emptyDescription = 'Try adjusting your search or filter',

  // Sorting props
  sortConfig = null,
  onSort = null,

  // Pagination props
  pagination = {
    currentPage: 1,
    totalPages: 1,
    totalEntries: 0,
    pageSize: 10,
    hasNext: false,
    hasPrevious: false
  },
  onPageChange = null,
  showPagination = true,

  // Layout props
  fixedHeight = true,
  tableHeight = '325px',

  // Selection props
  selectable = false,
  selectedRows = [],
  onRowSelect = null,
  onSelectAll = null,

  // Styling props
  bordered = true,
  striped = false,
  hoverable = true,
  compact = false,

  // Header props
  headerContent = null,
  showHeader = true,

  // Footer props
  footerContent = null,

  // Export props
  onExport = null,

  // Refresh props
  onRefresh = null,
  lastUpdated = null
}) => {
  const tableRef = useRef(null);
  const [hoveredRow, setHoveredRow] = useState(null);
  const [columnWidths, setColumnWidths] = useState({});
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll shadow effect
  useEffect(() => {
    const handleScroll = () => {
      if (tableRef.current) {
        setIsScrolled(tableRef.current.scrollTop > 0);
      }
    };

    const scrollContainer = tableRef.current;
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-12">
        <div className="text-center">
          {/* Modern loading animation */}
          <div className="relative mx-auto w-16 h-16">
            <div className="absolute inset-0 border-4 border-primary-200 dark:border-primary-900 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="mt-4 text-gray-600 dark:text-gray-400 font-medium">Loading data...</p>
          <p className="text-sm text-gray-500 dark:text-gray-500">Please wait a moment</p>
        </div>
      </div>
    );
  }

  const handleSort = (columnKey) => {
    if (onSort && columnKey) {
      let direction = 'asc';
      if (sortConfig && sortConfig.key === columnKey) {
        direction = sortConfig.direction === 'asc' ? 'desc' : 'asc';
      }
      onSort({ key: columnKey, direction });
    }
  };

  // Enhanced sort indicator with animations
  const getSortIndicator = (columnKey) => {
    const isActive = sortConfig && sortConfig.key === columnKey;

    if (!isActive) {
      return (
        <svg
          className="w-4 h-4 ml-1.5 text-gray-300 group-hover:text-gray-400 transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }

    return sortConfig.direction === 'asc' ? (
      <svg
        className="w-4 h-4 ml-1.5 text-primary-500 animate-bounce-subtle"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
      </svg>
    ) : (
      <svg
        className="w-4 h-4 ml-1.5 text-primary-500 animate-bounce-subtle"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
      </svg>
    );
  };

  // Handle select all
  const handleSelectAll = () => {
    if (onSelectAll) {
      onSelectAll(selectedRows.length === data.length ? [] : data.map(row => row.id));
    }
  };

  // Calculate pagination display
  const startEntry = pagination.totalEntries === 0 ? 0 :
    ((pagination.currentPage - 1) * pagination.pageSize) + 1;
  const endEntry = Math.min(pagination.currentPage * pagination.pageSize, pagination.totalEntries);

  // Generate page numbers with intelligent ellipsis
  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisible = 5;
    const currentPage = pagination.currentPage;
    const totalPages = pagination.totalPages;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pageNumbers.push(i);
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pageNumbers.push(i);
      } else {
        pageNumbers.push(1);
        pageNumbers.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pageNumbers.push(i);
        pageNumbers.push('...');
        pageNumbers.push(totalPages);
      }
    }
    return pageNumbers;
  };

  return (
    <div className={`
        bg-white dark:bg-gray-800 
        ${bordered ? 'border border-gray-200 dark:border-gray-700' : 'shadow-sm'} 
        rounded-xl overflow-hidden w-full flex flex-col
        transition-shadow duration-300 hover:shadow-md
      `}>
      {/* Table container with fixed height */}
      <div
        ref={tableRef}
        className={`
            overflow-auto scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-600
            ${isScrolled ? 'shadow-inner' : ''}
          `}
        style={{ height: fixedHeight ? tableHeight : 'auto' }}
      >
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-700 sticky top-0 z-10">
            <tr>
              {/* Selection checkbox */}
              {selectable && (
                <th className="px-4 py-3 w-10">
                  <input
                    type="checkbox"
                    checked={selectedRows.length === data.length && data.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                  />
                </th>
              )}

              {columns.map((column) => (
                <th
                  key={column.key}
                  className={`
                      px-6 py-3 text-left text-xs font-semibold
                      text-gray-600 dark:text-gray-300 uppercase tracking-wider 
                      whitespace-nowrap border-b border-gray-200 dark:border-gray-600
                      ${column.sortable !== false && onSort ? 'cursor-pointer group hover:bg-gray-100 dark:hover:bg-gray-600' : ''}
                      ${compact ? 'py-2' : 'py-3'}
                      ${column.align === 'right' ? 'text-right' : ''}
                      ${column.align === 'center' ? 'text-center' : ''}
                    `}
                  onClick={() => column.sortable !== false && handleSort(column.key)}
                  style={{ width: column.width }}
                >
                  <div className={`
                      flex items-center gap-1
                      ${column.align === 'right' ? 'justify-end' : ''}
                      ${column.align === 'center' ? 'justify-center' : ''}
                    `}>
                    {column.icon && (
                      <span className="text-gray-400">{column.icon}</span>
                    )}
                    <span>{column.title}</span>
                    {column.sortable !== false && onSort && getSortIndicator(column.key)}
                    {column.tooltip && (
                      <div className="relative group ml-1">
                        <svg className="w-3.5 h-3.5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                        </svg>
                        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 text-xs text-white bg-gray-900 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20">
                          {column.tooltip}
                        </div>
                      </div>
                    )}
                  </div>
                </th>
              ))}

              {actions && actions.length > 0 && (
                <th className={`
                    px-6 py-3 text-left text-xs font-semibold 
                    text-gray-600 dark:text-gray-300 uppercase tracking-wider 
                    whitespace-nowrap border-b border-gray-200 dark:border-gray-600
                    ${compact ? 'py-2' : 'py-3'}
                  `}>
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr
                  key={row.id || index}
                  className={`
                      transition-all duration-200
                      ${hoverable ? 'hover:bg-gray-50 dark:hover:bg-gray-700/50' : ''}
                      ${striped && index % 2 === 1 ? 'bg-gray-50/50 dark:bg-gray-700/20' : ''}
                      ${onRowClick ? 'cursor-pointer' : ''}
                      ${selectedRows.includes(row.id) ? 'bg-primary-50 dark:bg-primary-900/20' : ''}
                    `}
                  onClick={() => onRowClick?.(row)}
                  onMouseEnter={() => setHoveredRow(row.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                >
                  {/* Selection checkbox */}
                  {selectable && (
                    <td className="px-4 py-2 w-10">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(row.id)}
                        onChange={(e) => {
                          e.stopPropagation();
                          onRowSelect?.(row.id);
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-4 h-4 text-primary-600 rounded border-gray-300 focus:ring-primary-500"
                      />
                    </td>
                  )}

                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className={`
                          px-6 text-sm
                          ${compact ? 'py-1' : 'py-2'}
                          ${column.align === 'right' ? 'text-right' : ''}
                          ${column.align === 'center' ? 'text-center' : ''}
                          whitespace-nowrap
                        `}
                    >
                      {column.render ? (
                        column.render(row[column.key], row)
                      ) : column.key === 'status' || column.key === 'feeStatus' ? (
                        <StatusBadge status={row[column.key]} />
                      ) : column.key === 'name' || column.key === 'title' ? (
                        <span className="text-gray-900 dark:text-white font-medium">
                          {row[column.key]}
                        </span>
                      ) : column.key === 'email' ? (
                        <a
                          href={`mailto:${row[column.key]}`}
                          className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {row[column.key]}
                        </a>
                      ) : column.key === 'phone' ? (
                        <a
                          href={`tel:${row[column.key]}`}
                          className="text-gray-600 dark:text-gray-400 hover:text-primary-600"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {row[column.key]}
                        </a>
                      ) : column.key === 'amount' || column.key === 'price' ? (
                        <span className="text-gray-900 dark:text-white font-medium">
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD'
                          }).format(row[column.key])}
                        </span>
                      ) : column.key === 'date' || column.key === 'created' || column.key === 'updated' ? (
                        <span className="text-gray-500 dark:text-gray-400">
                          {new Date(row[column.key]).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                      ) : (
                        <span className="text-gray-600 dark:text-gray-400">
                          {row[column.key]}
                        </span>
                      )}
                    </td>
                  ))}

                  {actions && actions.length > 0 && (
                    <td className={`
                        px-6 text-sm
                        ${compact ? 'py-1' : 'py-2'}
                        whitespace-nowrap
                      `}>
                      <div className="flex items-center gap-1">
                        {actions.map((action, idx) => (
                          <button
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation();
                              action.onClick(row);
                            }}
                            className={`
                                w-7 h-7 flex items-center justify-center rounded-lg
                                transition-all duration-200 transform
                                hover:scale-110 active:scale-95
                                ${action.className || 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-gray-200'}
                              `}
                            title={action.label}
                          >
                            {action.icon}
                          </button>
                        ))}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length + (actions?.length > 0 ? 1 : 0) + (selectable ? 1 : 0)} className="px-6 py-10">
                  <div className="text-center">
                    {/* Enhanced empty state */}
                    <div className="relative mx-auto w-16 h-16 mb-2">
                      <div className="absolute inset-0 bg-gray-100 dark:bg-gray-700 rounded-full opacity-50 animate-pulse"></div>
                      <svg className="absolute inset-0 w-16 h-16 text-gray-400 p-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 font-medium text-sm mb-0.5">{emptyMessage}</p>
                    <p className="text-gray-500 dark:text-gray-500 text-xs">{emptyDescription}</p>

                    {/* Action buttons in empty state */}
                    <div className="flex items-center justify-center gap-2 mt-3">
                      {onRefresh && (
                        <button
                          onClick={onRefresh}
                          className="px-2.5 py-1 text-xs font-medium text-primary-600 bg-primary-50 hover:bg-primary-100 dark:text-primary-400 dark:bg-primary-900/20 dark:hover:bg-primary-900/30 rounded-lg transition-colors"
                        >
                          Refresh
                        </button>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer content */}
      {footerContent && (
        <div className="px-6 py-3 bg-gray-50 dark:bg-gray-700/50 border-t border-gray-200 dark:border-gray-700">
          {footerContent}
        </div>
      )}
      {/* Enhanced Pagination - Reduced top/bottom padding only */}
      {showPagination && pagination.totalEntries > 0 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-1.5 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
          {/* Entries info with improved styling */}
          <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
            <span className="hidden sm:inline">Showing</span>
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md font-medium text-gray-900 dark:text-white">
              {startEntry}
            </span>
            <span>-</span>
            <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-md font-medium text-gray-900 dark:text-white">
              {endEntry}
            </span>
            <span className="hidden sm:inline">of</span>
            <span className="font-medium text-gray-900 dark:text-white">{pagination.totalEntries}</span>
            <span>entries</span>
          </div>

          {/* Pagination controls with modern design */}
          <div className="flex items-center gap-2">
            {/* Previous button */}
            <button
              onClick={() => onPageChange?.(pagination.currentPage - 1)}
              disabled={!pagination.hasPrevious}
              className={`
          px-3 py-1.5 text-sm rounded-lg transition-all duration-200 flex items-center gap-1
          ${pagination.hasPrevious
                  ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:shadow-sm'
                  : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'}
        `}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Page numbers with micro-interactions */}
            <div className="flex items-center gap-1">
              {getPageNumbers().map((pageNum, index) => (
                pageNum === '...' ? (
                  <span key={`ellipsis-${index}`} className="px-2 text-gray-400">...</span>
                ) : (
                  <button
                    key={pageNum}
                    onClick={() => onPageChange?.(pageNum)}
                    className={`
                min-w-[36px] h-8 px-2 text-sm font-medium rounded-lg transition-all duration-200
                ${pagination.currentPage === pageNum
                        ? 'bg-primary-500 text-white hover:bg-primary-600 transform scale-105'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }
              `}
                  >
                    {pageNum}
                  </button>
                )
              ))}
            </div>

            {/* Next button */}
            <button
              onClick={() => onPageChange?.(pagination.currentPage + 1)}
              disabled={!pagination.hasNext}
              className={`
          px-3 py-1.5 text-sm rounded-lg transition-all duration-200 flex items-center gap-1
          ${pagination.hasNext
                  ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:shadow-sm'
                  : 'text-gray-300 dark:text-gray-600 cursor-not-allowed'}
        `}
            >
              <span className="hidden sm:inline">Next</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Table;