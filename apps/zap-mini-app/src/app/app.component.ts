import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterModule } from '@angular/router';
import { map, Observable } from 'rxjs';
import { EnvService } from './services/env.service';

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
    JsonPipe,
  ],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'ZAP!';

  // Services
  private http = inject(HttpClient);
  protected env = inject(EnvService);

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
    return this.http.get<HelloWorldResponseDto>(this.env.apiUrl).pipe(
      map((dto) => {
        return dto.message;
      })
    );
  }
}
