import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { MatDividerModule } from '@angular/material/divider';
import { MatListModule } from '@angular/material/list';

const API_BASE_URL = 'http://localhost:7002/api';

interface HelloWorldResponseDto {
  message: string;
}

@Component({
  imports: [
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatListModule,
    MatDividerModule,
  ],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  // Services
  private http = inject(HttpClient);

  // Signals
  protected message = signal<string | null>(null);

  // Methods
  /**
   * Handles the button click event.
   *
   * @returns {void}
   */
  protected onButtonClick(): void {
    this.getHelloWorld().subscribe((message) => {
      this.message.set(message);
    });
  }

  /**
   * Fetches the hello world message from the API.
   *
   * @returns {Observable<string>} An observable that emits the hello world message.
   */
  protected getHelloWorld(): Observable<string> {
    return this.http.get<HelloWorldResponseDto>(API_BASE_URL).pipe(
      map((dto) => {
        return dto.message;
      })
    );
  }
}
