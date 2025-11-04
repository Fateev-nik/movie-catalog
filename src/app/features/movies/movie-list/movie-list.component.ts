import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  ChangeDetectionStrategy,
  ChangeDetectorRef
} from '@angular/core';
import { Movie } from '../../../shared/interfaces/movie';
import { CommonModule } from '@angular/common';
import { MovieCardComponent} from '../movie-card/movie-card.component';
import { NgForOf } from '@angular/common';
import { MovieService } from '../../../core/services/movie.service';
import { HttpClientModule } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-movie-list',
  standalone: true,
  imports: [
    MovieCardComponent,
    CommonModule,
    NgForOf,
    HttpClientModule,
    ReactiveFormsModule
  ],
  templateUrl: './movie-list.component.html',
  styleUrl: './movie-list.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class MovieListComponent implements OnInit, OnDestroy {
  @Input() public searchTerm: string = '';
  public movies: Movie[] = [];
  public selectedMovie: Movie | null = null;
  public error = '';
  private sub!: Subscription

  constructor(private movieService: MovieService,  private cdr: ChangeDetectorRef) {}

  public ngOnInit(): void {
    this.fetchMovies();
  }

  public fetchMovies() {
    this.error = '';
    this.sub = this.movieService.getMovies().subscribe({
      next: (data) => {
        this.movies = data;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.error = err.message;
        this.cdr.markForCheck();
      }
    });
  }

  get filteredMovies(): Movie[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) return this.movies;

    return this.movies.filter(movie =>
      movie.title.toLowerCase().startsWith(term)
    );
  }

  public openMovie(movie: Movie) {
    this.selectedMovie = movie;
  }

  public closeModal() {
    this.selectedMovie = null;
  }

  public trackById(index: number, movie: Movie) {
    return movie.id;
  }

  public ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}
