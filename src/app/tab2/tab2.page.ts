import { ChangeDetectorRef, Component } from '@angular/core';

import { Pokemon } from '../models/pokemon';
import { PokemonService } from '../services/pokemon.service';

/**
 * Tela 2 — Outro Pokémon Aleatório.
 *
 * Mantém seus próprios dados de exibição e faz uma nova consulta à API
 * a cada toque no botão, sem reaproveitar o Pokémon da Tela 1.
 */
@Component({
  selector: 'app-tab2',
  templateUrl: 'tab2.page.html',
  styleUrls: ['tab2.page.scss'],
  standalone: false,
})
export class Tab2Page {
  /** Pokémon exibido nesta tela (independente da Tela 1). */
  pokemon: Pokemon | null = null;

  /** Peso convertido de hectogramas para quilogramas. */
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
   * Sorteia um novo ID entre 1 e 100 e consulta a mesma PokéAPI.
   */
  buscarOutroPokemon(): void {
    this.carregando = true;
    this.erro = '';
    this.pokemon = null;

    this.pokemonService.buscarPokemonAleatorio().subscribe({
      next: (pokemon) => {
        this.pokemon = pokemon;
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

  /** Nome com a primeira letra maiúscula. */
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
