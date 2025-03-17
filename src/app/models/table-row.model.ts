export interface TableRow {
  id: string;
  client: string;
  assignmentDate: string;
  cancellationDate: string;
  assignmentManager: string;
  localMinutes: string;
  internationalMinutes: string;
  amount: string;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}