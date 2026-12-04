import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonAvatar,
  IonLabel,
  IonSearchbar,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonBadge,
  InfiniteScrollCustomEvent,
} from '@ionic/angular';
import { RickMortyService } from '../../services/rick-morty';
import { Character } from '../../models/character.model';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.page.html',
  styleUrls: ['./characters.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonAvatar,
    IonLabel,
    IonSearchbar,
    IonInfiniteScroll,
    IonInfiniteScrollContent,
    IonBadge,
  ],
})
export class CharactersPage implements OnInit {
  private rmService = inject(RickMortyService);

  characters = signal<Character[]>([]);
  currentPage = 1;
  totalPages = 1;
  searchTerm = '';

  ngOnInit() {
    this.loadCharacters();
  }

  loadCharacters(event?: InfiniteScrollCustomEvent) {
    this.rmService.getCharacters(this.currentPage, this.searchTerm).subscribe({
      next: (res) => {
        this.totalPages = res.info.pages;
        this.characters.update((prev) => [...prev, ...res.results]);
        if (event) event.target.complete();
      },
      error: () => {
        if (this.currentPage === 1) this.characters.set([]);
        if (event) event.target.complete();
      },
    });
  }

  onSearch(event: any) {
    this.searchTerm = event.detail.value || '';
    this.currentPage = 1;
    this.characters.set([]);
    this.loadCharacters();
  }

  loadMore(event: InfiniteScrollCustomEvent) {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadCharacters(event);
    } else {
      event.target.complete();
    }
  }
}
