import { Component } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MATERIAL_MODULES } from '../../shared/material';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProfileService } from '../../services/profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule, ...MATERIAL_MODULES],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent {
  roles = ['Admin', 'User', 'Manager'];

  form!: any;

  constructor(
    private fb: FormBuilder,
    private service: ProfileService,
    private snackBar: MatSnackBar
  ) {
    this.form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    role: ['', Validators.required],
    notification: [false]
  })
  }

  get() {
    return this.form.value;
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    this.service.saveProfile(this.form.value as any).subscribe(() => {
      this.snackBar.open('Saved!', 'Close', {duration : 2000})
    })
  }
}
