export type DataTableLabels = {
  search: string;
  searchPlaceholder: string;
  columns: string;
  toggleColumns: string;
  selectAll: string;
  selectRow: string;
  pagination: string;
  rowsPerPage: string;
  firstPage: string;
  previousPage: string;
  nextPage: string;
  lastPage: string;
  pageInfo: (page: number, pageCount: number) => string;
  selectedCount: (selected: number, total: number) => string;
  loading: string;
  noResults: string;
};

export const defaultLabels: DataTableLabels = {
  search: 'Search',
  searchPlaceholder: 'Search...',
  columns: 'Columns',
  toggleColumns: 'Toggle columns',
  selectAll: 'Select all rows on this page',
  selectRow: 'Select row',
  pagination: 'Pagination',
  rowsPerPage: 'Rows per page',
  firstPage: 'First page',
  previousPage: 'Previous page',
  nextPage: 'Next page',
  lastPage: 'Last page',
  pageInfo: (page, pageCount) => `Page ${String(page)} of ${String(pageCount)}`,
  selectedCount: (selected, total) => `${String(selected)} of ${String(total)} row(s) selected.`,
  loading: 'Loading...',
  noResults: 'No results.',
};
