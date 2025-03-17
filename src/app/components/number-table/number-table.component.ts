import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NumberService } from '../../services/number.service';
import { LanguageService } from '../../services/language.service';
import { TableRow, PaginationInfo } from '../../models/table-row.model';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-number-table',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './number-table.component.html',
  styleUrls: ['./number-table.component.scss']
})
export class NumberTableComponent implements OnInit, OnDestroy {
  tableData: TableRow[] = [];
  pagination: PaginationInfo = {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 10
  };
  isRtl = true;
  private destroy$ = new Subject<void>();

  constructor(
    private numberService: NumberService,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    // Load initial data
    this.loadTableData(1);

    // Subscribe to language changes
    this.languageService.currentLang$
      .pipe(takeUntil(this.destroy$))
      .subscribe(lang => {
        this.isRtl = lang === 'ar';
      });
  }

  loadTableData(page: number): void {
    this.numberService.getTableData(page, this.pagination.itemsPerPage)
      .pipe(takeUntil(this.destroy$))
      .subscribe(data => {
        this.tableData = data.rows;
        this.pagination = data.pagination;
      });
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.pagination.totalPages) {
      this.loadTableData(page);
    }
  }

  getPageArray(): number[] {
    const pages = [];
    const { currentPage, totalPages } = this.pagination;
    
    // Always show first page, last page, current page, and pages around current
    for (let i = 1; i <= totalPages; i++) {
      if (
        i === 1 || 
        i === totalPages || 
        i === currentPage || 
        (i >= currentPage - 1 && i <= currentPage + 1)
      ) {
        pages.push(i);
      }
    }
    
    return pages;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}