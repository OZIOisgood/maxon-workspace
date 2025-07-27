import { AuthStore } from '@alpha/web/auth/data-access';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, effect, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { SettingsStore } from './settings.store';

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
    MatProgressSpinnerModule,
    MatSnackBarModule,
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SettingsComponent {
  private readonly authStore = inject(AuthStore);
  readonly settingsStore = inject(SettingsStore);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialogRef = inject(MatDialogRef<SettingsComponent>);
  private readonly cdr = inject(ChangeDetectorRef);

  settingsForm: FormGroup;
  private isUpdating = false;

  // Default avatar SVG
  readonly defaultAvatarSvg = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGhlaWdodD0iMjRweCIgdmlld0JveD0iMCAwIDI0IDI0IiB3aWR0aD0iMjRweCIgZmlsbD0iI2UzZTNlMyI+PHBhdGggZD0iTTAgMGgyNHYyNEgwVjB6IiBmaWxsPSJub25lIi8+PHBhdGggZD0iTTEyIDEyYzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHptMCAyYy0yLjY3IDAtOCAxLjM0LTggNHYxYzAgLjU1LjQ1IDEgMSAxaDE0Yy41NSAwIDEtLjQ1IDEtMXYtMWMwLTIuNjYtNS4zMy00LTgtNHoiLz48L3N2Zz4=';

  // Expose auth store state
  authState = this.authStore;

  constructor() {
    const currentUser = this.authStore.user();
    const currentAvatar = currentUser?.avatar || null;
    
    // Initialize settings store with current avatar
    this.settingsStore.initializeAvatar(currentAvatar);
    
    this.settingsForm = this.fb.group({
      name: [currentUser?.name || '', [Validators.required, Validators.minLength(2)]],
    });

    // Watch for auth state changes and disable/enable form accordingly
    effect(() => {
      const isLoading = this.authStore.isLoading();
      if (isLoading) {
        this.settingsForm.disable();
      } else {
        this.settingsForm.enable();
      }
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
      
      // Prepare update data
      const updateData: { name?: string; avatar?: string | null } = {};
      if (name !== this.authStore.user()?.name) {
        updateData.name = name;
      }
      
      // Include avatar if it has changed
      if (this.settingsStore.hasAvatarChanged()) {
        updateData.avatar = this.settingsStore.avatarForUpdate();
      }
      
      this.authStore.updateProfile(updateData);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.settingsForm.controls).forEach(key => {
        this.settingsForm.get(key)?.markAsTouched();
      });
    }
  }

  onFileSelect(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        this.snackBar.open('Please select a valid image file', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
        return;
      }
      
      // Validate file size (10MB limit - will be resized to 64x64)
      if (file.size > 10 * 1024 * 1024) {
        this.snackBar.open('Image size must be less than 10MB', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
        return;
      }
      
      this.settingsStore.setSelectedFile(file);
      this.convertToBase64(file);
    }
  }

  private convertToBase64(file: File) {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      // Resize the image to 64x64 pixels before setting it
      this.resizeImage(result, 64, 64).then((resizedBase64) => {
        this.settingsStore.setPreviewAvatar(resizedBase64);
        this.cdr.markForCheck();
      }).catch((error) => {
        console.error('Error resizing image:', error);
        this.settingsStore.setProcessingImage(false);
        this.snackBar.open('Error processing image', 'Close', {
          duration: 3000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      });
    };
    reader.readAsDataURL(file);
  }

  private resizeImage(base64: string, width: number, height: number): Promise<string> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        
        if (!ctx) {
          reject(new Error('Could not get canvas context'));
          return;
        }

        // Set canvas dimensions
        canvas.width = width;
        canvas.height = height;

        // Clear canvas with transparent background
        ctx.clearRect(0, 0, width, height);

        // Enable image smoothing for better quality
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        // Draw the resized image
        ctx.drawImage(img, 0, 0, width, height);

        // Convert to base64 using PNG to preserve transparency
        const resizedBase64 = canvas.toDataURL('image/png');
        resolve(resizedBase64);
      };
      
      img.onerror = () => {
        reject(new Error('Failed to load image'));
      };
      
      img.src = base64;
    });
  }

  removeAvatar() {
    this.settingsStore.removeAvatar();
    this.cdr.markForCheck();
  }

  triggerFileInput() {
    const fileInput = document.getElementById('avatar-input') as HTMLInputElement;
    fileInput?.click();
  }

  onCancel() {
    this.dialogRef.close();
  }
}
