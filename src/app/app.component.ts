import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NumberModalComponent } from './components/number-modal/number-modal.component';
import { LanguageService } from './services/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    NumberModalComponent
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  isRtl = true;
  showModal = true;

  constructor(private languageService: LanguageService) {
    this.isRtl = this.languageService.isRtl;
    this.languageService.currentLang$.subscribe(lang => {
      this.isRtl = lang === 'ar';
    });
  }

  toggleLanguage(): void {
    const newLang = this.isRtl ? 'en' : 'ar';
    this.languageService.setLanguage(newLang);
  }

  toggleModal(): void {
    this.showModal = !this.showModal;
  }
}