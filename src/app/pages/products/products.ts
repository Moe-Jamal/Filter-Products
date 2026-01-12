import { Component, inject, signal } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { Category } from '../../interface/category';
import { Product } from '../../interface/product';
import { ProductsService } from '../../services/products';
import { PaginatorModule, PaginatorState } from 'primeng/paginator';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-products',
  imports: [ProductCard, PaginatorModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  private readonly productsService = inject(ProductsService);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly router = inject(Router);

  categoryList = signal<Category[]>([]);
  productsList = signal<Product[]>([]);
  categoryId = signal<string | undefined>(undefined);

  totalRecords = signal<number>(0);
  rowsPerPage = signal<number>(10);
  currentPage = signal<number>(1);
  first = signal<number>(0);
  currentSort = signal<string>('price');

  ngOnInit(): void {
    this.getCateogryData();

    this.activatedRoute.queryParams.subscribe((params) => {
      const page = params['page'] ? parseInt(params['page']) : 1;
      const cateId = params['categoryId'] || undefined;
      const sort = params['sort'] || 'price';

      this.categoryId.set(cateId);
      this.currentPage.set(page);
      this.currentSort.set(sort);
      this.first.set((page - 1) * this.rowsPerPage());

      this.fetchProducts(cateId, page, sort);
    });
  }

  onPageChange(event: PaginatorState) {
    const page = (event.page ?? 0) + 1;
    this.updateUrl({ page });
  }

  getCateogryData(): void {
    this.productsService.setGetCategorys().subscribe({
      next: (res) => {
        this.categoryList.set(res.data);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  private updateUrl(params: any): void {
    this.router.navigate([], {
      relativeTo: this.activatedRoute,
      queryParams: params,
      queryParamsHandling: 'merge',
    });
  }

  fetchProducts(cateId?: string, page: number = 1, sort: string = 'price'): void {
    this.productsService.setGetProducts(cateId, page, undefined, undefined, sort).subscribe({
      next: (res) => {
        this.productsList.set(res.data);
        this.totalRecords.set(res.results);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }

  sortProducts(event: Event): void {
    const sortOption = (event.target as HTMLSelectElement).value;
    this.updateUrl({ sort: sortOption, page: 1 });
  }

  filterByCategory(cateId?: string): void {
    this.updateUrl({ categoryId: cateId, page: 1 });
  }
}
