import { PostsStore } from '@alpha/web/posts/data-access';
import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'lib-alpha-web-post-bottom-sheet',
  imports: [
    CommonModule, 
    MatListModule, 
    MatIconModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule, 
    ReactiveFormsModule
  ],
  templateUrl: './post-bottom-sheet.component.html',
  styleUrl: './post-bottom-sheet.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PostBottomSheetComponent {
  private readonly fb = inject(FormBuilder);
  private readonly postsStore = inject(PostsStore);
  private readonly bottomSheetRef = inject(MatBottomSheetRef<PostBottomSheetComponent>);

  postForm: FormGroup = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    content: ['', [Validators.required, Validators.minLength(10)]]
  });

  onSubmit(): void {
    if (this.postForm.valid) {
      const { title, content } = this.postForm.value;
      this.postsStore.createPost({ title, content });
      this.bottomSheetRef.dismiss();
    }
  }

  onCancel(): void {
    this.bottomSheetRef.dismiss();
  }
}
