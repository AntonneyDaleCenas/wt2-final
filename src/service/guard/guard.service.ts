import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';

import { GuestRecord, CreateGuestPayload } from '../../model/login.model';

@Injectable({
  providedIn: 'root'
})
export class GuardService {

  private http = inject(HttpClient);
  private router = inject(Router);

  private apiUrl = 'http://localhost:3000/guests'; // ✅ changed endpoint

  // 🔐 AUTH
  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin123') {
      localStorage.setItem('role', 'admin');
      return true;
    }
    return false;
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/']);
  }

  isAdmin(): boolean {
    return localStorage.getItem('role') === 'admin';
  }

  
  // 👥 GUEST DATA
  private guestsSubject = new BehaviorSubject<GuestRecord[]>([]);
  guests$ = this.guestsSubject.asObservable();

  async loadGuests(): Promise<void> {
    try {
      const data = await firstValueFrom(
        this.http.get<GuestRecord[]>(this.apiUrl)
      );
      this.guestsSubject.next(data ?? []);
    } catch (e) {
      console.error('Load guests failed', e);
    }
  }

  async createGuest(payload: CreateGuestPayload): Promise<void> {
    try {
      await firstValueFrom(
        this.http.post(this.apiUrl, payload)
      );
      await this.loadGuests();
    } catch (e) {
      console.error('Create guest failed', e);
      throw e;
    }
  }

  async deleteGuest(id: string): Promise<void> {
    try {
      await firstValueFrom(
        this.http.delete(`${this.apiUrl}/${id}`)
      );
      await this.loadGuests();
    } catch (e) {
      console.error('Delete guest failed', e);
      throw e;
    }
  }
}