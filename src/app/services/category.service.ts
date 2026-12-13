import { Injectable } from '@angular/core';

export interface Category {
  id: number,
  name: string,
  image?: string
}
@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  category: Category[] = [
    { id: 101, name: "elctrolite" },
    { id: 102, name: "clothes" },
    { id: 3, name: "twellery" }
  ];

  getCategories(): Category[] {
    return this.category;
  }





  constructor() { }
}
