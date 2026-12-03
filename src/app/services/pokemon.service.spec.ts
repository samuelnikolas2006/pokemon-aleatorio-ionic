import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { Pokemon } from '../models/pokemon';
import { PokemonService } from './pokemon.service';

describe('PokemonService', () => {
  let service: PokemonService;
  let httpMock: HttpTestingController;

  const pokemonExemplo: Pokemon = {
    id: 25,
    name: 'pikachu',
    weight: 60,
    sprites: { front_default: 'https://exemplo/pikachu.png' },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PokemonService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve ser criado', () => {
    expect(service).toBeTruthy();
  });

  it('deve sortear um ID inteiro entre 1 e 100', () => {
    for (let i = 0; i < 200; i++) {
      const id = service.sortearId();
      expect(Number.isInteger(id)).toBe(true);
      expect(id).toBeGreaterThanOrEqual(1);
      expect(id).toBeLessThanOrEqual(100);
    }
  });

  it('deve consultar o endpoint da PokéAPI pelo ID informado', () => {
    service.buscarPorId(25).subscribe((pokemon) => {
      expect(pokemon.name).toBe('pikachu');
    });

    const requisicao = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/25');
    expect(requisicao.request.method).toBe('GET');
    requisicao.flush(pokemonExemplo);
  });

  it('deve retornar uma mensagem amigável em caso de falha', () => {
    service.buscarPorId(25).subscribe({
      next: () => { throw new Error('deveria ter falhado'); },
      error: (erro: Error) => {
        expect(erro.message).toContain('Não foi possível buscar o Pokémon');
      },
    });

    const requisicao = httpMock.expectOne('https://pokeapi.co/api/v2/pokemon/25');
    requisicao.flush('erro', { status: 500, statusText: 'Server Error' });
  });
});
