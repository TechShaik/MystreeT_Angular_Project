import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <h1>Admin - Product Management</h1>
      <p class="note">Admin CRUD interface - To be implemented in Sprint 3</p>
      <a routerLink="/products" class="btn btn-primary">View Products</a>
    </div>
  `,
  styles: [`
    .container { padding: 40px 20px; text-align: center; }
    .note { color: #666; margin: 30px 0; }
    .btn { display: inline-block; text-decoration: none; }
  `]
})
export class ProductManagementComponent {}
