import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { NumberDetails } from '../models/number.model';
import { PaginationInfo, TableRow } from '../models/table-row.model';

@Injectable({
  providedIn: 'root'
})
export class NumberService {
  // Mock data for the demo
  private mockNumberDetails: NumberDetails = {
    id: '1',
    number: '01234567890',
    status: 'قيد الإستخدام',
    protocolName: 'فودافون مصر',
    country: 'المملكةالعربية السعودية ',
    countryFlag: 'saudi-arabia',
    currentClient: 'الشركة الألمانية للإبادة...',
    extensionsCount: '09',
    currentBalance: '5000 ج.م',
    clientBalance: '5000 ج.م',
    totalBalance: '5000 ج.م',
    lastShipmentDate: '2024/12/29',
    createdBy: 'عبدالرحيم إسماعيل ناصف',
    creationDate: '01/12/2024',
    creationTime: '04:30 م'
  };

  private mockTableData: TableRow[] = [
    {
      id: '1',
      client: 'الشركة الألمانية للإبادة...',
      assignmentDate: '01/12/2024',
      cancellationDate: '-',
      assignmentManager: 'عبدالرحيم إسماعيل ناصف',
      localMinutes: '7654',
      internationalMinutes: '122',
      amount: '61890 ج.م'
    },
    {
      id: '2',
      client: 'الشركة الألمانية للإبادة...',
      assignmentDate: '01/12/2024',
      cancellationDate: '01/12/2024',
      assignmentManager: 'عبدالرحيم إسماعيل ناصف',
      localMinutes: '7654',
      internationalMinutes: '122',
      amount: '61890 ج.م'
    },
    {
      id: '3',
      client: 'الشركة الألمانية للإبادة...',
      assignmentDate: '01/12/2024',
      cancellationDate: '01/12/2024',
      assignmentManager: 'عبدالرحيم إسماعيل ناصف',
      localMinutes: '7654',
      internationalMinutes: '122',
      amount: '61890 ج.م'
    },
    {
      id: '4',
      client: 'الشركة الألمانية للإبادة...',
      assignmentDate: '01/12/2024',
      cancellationDate: '01/12/2024',
      assignmentManager: 'عبدالرحيم إسماعيل ناصف',
      localMinutes: '7654',
      internationalMinutes: '122',
      amount: '61890 ج.م'
    }
  ];

  private mockPaginationInfo: PaginationInfo = {
    currentPage: 1,
    totalPages: 5,
    totalItems: 55,
    itemsPerPage: 10
  };

  constructor() { }

  getNumberDetails(): Observable<NumberDetails> {
    return of(this.mockNumberDetails);
  }

  getTableData(page: number, itemsPerPage: number): Observable<{ rows: TableRow[], pagination: PaginationInfo }> {
    // In a real app, this would be an API call with pagination parameters
    return of({
      rows: this.mockTableData,
      pagination: {
        ...this.mockPaginationInfo,
        currentPage: page
      }
    });
  }
}