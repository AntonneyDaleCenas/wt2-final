import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router'; // ✅ IMPORT THIS

interface GuestEntry {
  name: string;
  time: string;
}

@Component({
  selector: 'app-guards-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class GuardsDashboardComponent implements OnInit {

  totalEntries = 0;
  todayEntries = 0;

  searchTerm = '';
  guestEntries: GuestEntry[] = [];
  filteredEntries: GuestEntry[] = [];

  constructor(private router: Router) {} // ✅ INJECT ROUTER

  ngOnInit(): void {
    this.guestEntries = [];
    this.filteredEntries = [...this.guestEntries];

    this.totalEntries = this.guestEntries.length;
    this.todayEntries = this.guestEntries.length;
  }

  filterEntries() {
    this.filteredEntries = this.guestEntries.filter(entry =>
      entry.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  logout() {
    localStorage.clear();

    // ✅ REDIRECT TO LOGIN
    this.router.navigate(['/login']);
  }
}