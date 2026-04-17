import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MATERIAL_MODULES } from '../../shared/material';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProfileService } from '../../services/profile.service';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ReactiveFormsModule, ...MATERIAL_MODULES, CommonModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss',
})
export class ProfileComponent implements OnInit {
  roles = ['Admin', 'User', 'Manager'];
  form!: any;
  selectedIndex = 0;

  constructor(
    private fb: FormBuilder,
    private service: ProfileService,
    private snackBar: MatSnackBar,
    private router: Router,
    private route: ActivatedRoute,
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      notification: [false],
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      const tab = params['tab'];
      if (tab === 'preview') {
        this.selectedIndex = 1;
      } else {
        this.selectedIndex = 0;
      }
    });
  }

  get preview() {
    return this.form.value;
  }

  onTabChange(index: number) {
    const tab = index === 1 ? 'preview' : 'edit';

    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { tab },
      queryParamsHandling: 'merge',
    });
  }

  save() {
    if (this.form.invalid) {
      return;
    }

    this.service.saveProfile(this.form.value as any).subscribe(() => {
      this.snackBar.open('Saved!', 'Close', { duration: 2000 });
    });
  }
}
