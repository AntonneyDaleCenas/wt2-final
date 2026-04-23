import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-guest',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './guest.component.html',
  styleUrls: ['./guest.component.scss']
})
export class GuestComponent {
  private readonly router = inject(Router);

  // Your Form Logic
  guestForm = new FormGroup({
  firstName: new FormControl('', [Validators.required]),
  lastName: new FormControl('', [Validators.required]),
  time: new FormControl('', [Validators.required]),      // Must be 'time'
  purpose: new FormControl('', [Validators.required]),
  department: new FormControl('', [Validators.required])
});

  // This fixes the red error in your screenshot!
  showSelection() {
    // Since we are in the 'guest' folder/route, 
    // going 'back' means navigating back to the login folder/route.
    this.router.navigate(['/login']);
  }

  onSubmitEntry() {
    if (this.guestForm.valid) {
      console.log('Form Submitted:', this.guestForm.value);
      alert('Entry Recorded Successfully!');
      this.router.navigate(['/login']);
    }
  }
}