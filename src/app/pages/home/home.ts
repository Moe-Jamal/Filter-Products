import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Brand } from '../../interface/brand';
import { Category } from '../../interface/category';
import { ProductsService } from '../../services/products';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private productsService = inject(ProductsService);
  private router = inject(Router);

  navigateToCategory(categoryId: string): void {
    this.router.navigate(['/products'], { queryParams: { categoryId } });
  }

  categories = signal<Category[]>([]);
  brands = signal<Brand[]>([]);

  ngOnInit(): void {
    this.getCategories();
    this.getBrands();
  }

  getCategories(): void {
    this.productsService.setGetCategorys().subscribe({
      next: (res) => {
        this.categories.set(res.data);
      },
      error: (err) => {
        console.error('Error fetching categories:', err);
      },
    });
  }

  getBrands(): void {
    this.productsService.getBrands().subscribe({
      next: (res) => {
        this.brands.set(res.data);
      },
      error: (err) => {
        console.error('Error fetching brands:', err);
      },
    });
  }
}
