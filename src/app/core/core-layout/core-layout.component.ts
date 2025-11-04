import { Component } from '@angular/core';
import { MovieListComponent } from '../../features/movies/movie-list/movie-list.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-core-layout',
  standalone: true,
  imports: [
    MovieListComponent,
    FormsModule
  ],
  templateUrl: './core-layout.component.html',
  styleUrl: './core-layout.component.css'
})
export class CoreLayoutComponent {
  public searchText = '';
}
