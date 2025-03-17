import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NumberDetails } from '../../models/number.model';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-number-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './number-header.component.html',
  styleUrls: ['./number-header.component.scss']
})
export class NumberHeaderComponent implements OnChanges {
  @Input() numberDetails!: NumberDetails;
  isRtl = true;

  constructor(private languageService: LanguageService) {
    this.isRtl = this.languageService.isRtl;
    this.languageService.currentLang$.subscribe(lang => {
      this.isRtl = lang === 'ar';
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['numberDetails'] && !changes['numberDetails'].firstChange) {
      // Handle changes to numberDetails if needed
    }
  }

  // Helper method to get status class
  getStatusClass(): string {
    if (this.numberDetails.status === 'قيد الإستخدام' || 
        this.numberDetails.status === 'In Use') {
      return 'status-active';
    }
    return 'status-inactive';
  }
}