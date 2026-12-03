import { ChangeDetectorRef, Component } from '@angular/core';

import { Pokemon } from '../models/pokemon';
import { PokemonService } from '../services/pokemon.service';

/**
 * Tela 1 — Pokémon Aleatório.
 *
 * Possui seus próprios dados de exibição: o Pokémon mostrado aqui não é
 * compartilhado com a Tela 2.
 */
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
  /** Pokémon retornado pela última consulta (null enquanto não houver). */
  pokemon: Pokemon | null = null;

  /** Peso já convertido de hectogramas para quilogramas. */
  pesoKg = 0;

  /** Indica que a requisição está em andamento. */
  carregando = false;

  /** Mensagem amigável de erro (vazia quando não há erro). */
  erro = '';

  constructor(
    private readonly pokemonService: PokemonService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  /**
   * Sorteia um ID entre 1 e 100, consulta a PokéAPI e atualiza a tela.
   */
  buscarPokemon(): void {
    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    this.pokemonService.buscarPokemonAleatorio().subscribe({
      next: (pokemon) => {
        this.pokemon = pokemon;
        // A API retorna o peso em hectogramas: dividir por 10 para obter kg.
        this.pesoKg = pokemon.weight / 10;
        this.carregando = false;
        // Garante a atualização da tela quando a resposta chega da API.
        this.cdr.markForCheck();
      },
      error: (erro: Error) => {
        this.erro = erro.message;
        this.carregando = false;
        this.cdr.markForCheck();
      },
    });
  }

  /** Nome com a primeira letra maiúscula (ex.: "pikachu" -> "Pikachu"). */
  get nomePokemon(): string {
    if (!this.pokemon) {
      return '';
    }
    return this.pokemon.name.charAt(0).toUpperCase() + this.pokemon.name.slice(1);
  }

  /** URL da imagem exibida, com a arte oficial como alternativa. */
  get imagemPokemon(): string {
    return (
      this.pokemon?.sprites.front_default ??
      this.pokemon?.sprites.other?.['official-artwork']?.front_default ??
      'assets/icon/favicon.png'
    );
  }
}
