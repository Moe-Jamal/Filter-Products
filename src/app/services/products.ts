import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
const environment = {
  apiUrl: 'https://ecommerce.routemisr.com/api/v1/',
};
@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private readonly httpClient = inject(HttpClient);

  setGetCategorys(): Observable<any> {
    return this.httpClient.get(`${environment.apiUrl}categories`);
  }

  getBrands(): Observable<any> {
    return this.httpClient.get(`${environment.apiUrl}brands`);
  }

  setGetProducts(
    cateId?: string,
    page?: number,
    minPrice?: number,
    maxPrice?: number,
    sort: string = 'price'
  ): Observable<any> {
    let params = new HttpParams().set('limit', '10').set('sort', sort);
    if (cateId) {
      params = params.set('category[in]', cateId);
    }
    if (minPrice !== undefined) {
      params = params.set('price[gte]', minPrice.toString());
    }
    if (maxPrice !== undefined) {
      params = params.set('price[lte]', maxPrice.toString());
    }
    if (page !== undefined) {
      params = params.set('page', page.toString());
    }
    return this.httpClient.get(`${environment.apiUrl}products`, { params });
  }
}
