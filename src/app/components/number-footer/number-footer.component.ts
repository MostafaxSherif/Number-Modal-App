import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-number-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './number-footer.component.html',
  styleUrls: ['./number-footer.component.scss']
})
export class NumberFooterComponent {
  @Input() createdBy: string = '';
  @Input() creationDate: string = '';
  @Input() creationTime: string = '';
  isRtl = true;

  constructor(private languageService: LanguageService) {
    this.isRtl = this.languageService.isRtl;
    this.languageService.currentLang$.subscribe(lang => {
      this.isRtl = lang === 'ar';
    });
  }
}