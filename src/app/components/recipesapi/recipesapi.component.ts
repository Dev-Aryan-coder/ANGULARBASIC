import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ReceipeService } from '../../services/receipe.service';
import { recipe } from '../../entities/receipe';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-recipesapi',
  imports: [CommonModule],
  templateUrl: './recipesapi.component.html',
  styleUrl: './recipesapi.component.css'
})
export class RecipesapiComponent implements OnInit {
  recipes: recipe[] = [];

  constructor(private receipeService: ReceipeService, private activatedRoute: ActivatedRoute) { }

  ngOnInit(): void {
    this.receipeService.getrecipes().subscribe({
      next: (data) => {
        this.recipes = data.recipes;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}
