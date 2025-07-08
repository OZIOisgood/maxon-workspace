import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ZapNavbarComponent } from '@maxon-workspace/zap-navbar';

@Component({
  imports: [CommonModule, RouterModule, ZapNavbarComponent],
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  title = 'ZAP!';
}
