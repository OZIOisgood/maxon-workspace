import { AuthStore } from '@alpha/web/auth/data-access';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'lib-alpha-web-auth-settings',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatProgressBarModule,
    MatSnackBarModule,
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent {
  private readonly authStore = inject(AuthStore);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialogRef = inject(MatDialogRef<SettingsComponent>);

  settingsForm: FormGroup;
  private isUpdating = false;

  // Expose auth store state
  authState = this.authStore;

  constructor() {
    const currentUser = this.authStore.user();
    
    this.settingsForm = this.fb.group({
      name: [currentUser?.name || '', [Validators.required, Validators.minLength(2)]],
    });

    // Watch for successful profile update
    effect(() => {
      const isLoading = this.authStore.isLoading();
      const error = this.authStore.error();
      
      if (this.isUpdating && !isLoading && !error) {
        this.snackBar.open('Profile updated successfully!', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
        this.dialogRef.close();
        this.isUpdating = false;
      }
    });
  }

  onSubmit() {
    if (this.settingsForm.valid) {
      this.authStore.clearError();
      this.isUpdating = true;
      const { name } = this.settingsForm.value;
      this.authStore.updateProfile({ name });
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.settingsForm.controls).forEach(key => {
        this.settingsForm.get(key)?.markAsTouched();
      });
    }
  }

  onCancel() {
    this.dialogRef.close();
  }
}
