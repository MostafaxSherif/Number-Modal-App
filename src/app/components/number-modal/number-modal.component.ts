import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NumberService } from '../../services/number.service';
import { LanguageService } from '../../services/language.service';
import { NumberDetails } from '../../models/number.model';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { NumberHeaderComponent } from '../number-header/number-header.component';
import { NumberTableComponent } from '../number-table/number-table.component';
import { NumberFooterComponent } from '../number-footer/number-footer.component';

@Component({
  selector: 'app-number-modal',
  standalone: true,
  imports: [
    CommonModule,
    NumberHeaderComponent,
    NumberTableComponent,
    NumberFooterComponent
  ],
  templateUrl: './number-modal.component.html',
  styleUrls: ['./number-modal.component.scss']
})
export class NumberModalComponent implements OnInit, OnDestroy {
  numberDetails: NumberDetails | null = null;
  isRtl = true;
  private destroy$ = new Subject<void>();

  constructor(
    private numberService: NumberService,
    private languageService: LanguageService
  ) {}

  ngOnInit(): void {
    // Get number details
    this.numberService.getNumberDetails()
      .pipe(takeUntil(this.destroy$))
      .subscribe(details => {
        this.numberDetails = details;
      });

    // Subscribe to language changes
    this.languageService.currentLang$
      .pipe(takeUntil(this.destroy$))
      .subscribe(lang => {
        this.isRtl = lang === 'ar';
      });
  }

  closeModal(): void {
    // In a real app, this would emit an event to the parent component
    console.log('Close modal clicked');
  }

  toggleLanguage(): void {
    const newLang = this.isRtl ? 'en' : 'ar';
    this.languageService.setLanguage(newLang);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}