import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {
  isAuthenticated = this.authService.isAuthenticated;
  currentUser = this.authService.currentUser;
  cartItemCount = computed(() => this.cartService.cart().totalItems);

  constructor(
    public authService: AuthService,
    private cartService: CartService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/products']);
  }

  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }
}
