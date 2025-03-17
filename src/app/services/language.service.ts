import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLangSubject = new BehaviorSubject<string>('ar');
  currentLang$ = this.currentLangSubject.asObservable();
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: object) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    let savedLang = 'ar';
    if (this.isBrowser) {
      savedLang = localStorage.getItem('preferredLanguage') || 'ar';
    }

    this.setLanguage(savedLang);
  }

  setLanguage(lang: string): void {
    if (this.isBrowser) {
      document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
      document.documentElement.lang = lang;
      document.body.classList.toggle('rtl', lang === 'ar');
      document.body.classList.toggle('ltr', lang === 'en');
      localStorage.setItem('preferredLanguage', lang);
    }

    this.currentLangSubject.next(lang);
  }

  get currentLanguage(): string {
    return this.currentLangSubject.value;
  }

  get isRtl(): boolean {
    return this.currentLangSubject.value === 'ar';
  }
}
