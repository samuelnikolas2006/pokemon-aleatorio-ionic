import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, timeout, throwError } from 'rxjs';

import { Pokemon } from '../models/pokemon';

/**
 * Serviço responsável por toda a comunicação com a PokéAPI.
 *
 * As páginas não conhecem a URL da API: elas apenas pedem um Pokémon
 * aleatório e recebem um Observable com a resposta tratada.
 */
@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  /** Endpoint base da PokéAPI. */
  private readonly urlBase = 'https://pokeapi.co/api/v2/pokemon';

  /** Faixa permitida para o sorteio do ID (1 a 100). */
  private readonly idMinimo = 1;
  private readonly idMaximo = 100;

  /** Tempo máximo de espera por uma resposta da API (em milissegundos). */
  private readonly tempoLimite = 15000;

  constructor(private readonly http: HttpClient) {}

  /**
   * Sorteia um número inteiro entre 1 e 100 (inclusive).
   */
  sortearId(): number {
    return Math.floor(Math.random() * (this.idMaximo - this.idMinimo + 1)) + this.idMinimo;
  }

  /**
   * Consulta um Pokémon pelo ID informado.
   */
  buscarPorId(id: number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.urlBase}/${id}`).pipe(
      timeout(this.tempoLimite),
      catchError(() => throwError(() => new Error(this.mensagemErro)))
    );
  }

  /**
   * Sorteia um ID entre 1 e 100 e consulta o Pokémon correspondente.
   */
  buscarPokemonAleatorio(): Observable<Pokemon> {
    return this.buscarPorId(this.sortearId());
  }

  /** Mensagem amigável exibida ao usuário em caso de falha. */
  private readonly mensagemErro =
    'Não foi possível buscar o Pokémon. Verifique sua conexão com a internet e tente novamente.';
}
