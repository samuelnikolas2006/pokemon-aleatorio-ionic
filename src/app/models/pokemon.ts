/**
 * Interfaces que representam apenas os campos da PokéAPI utilizados
 * nesta aplicação (GET https://pokeapi.co/api/v2/pokemon/{id}).
 */

export interface PokemonSprites {
  /** URL do sprite padrão (imagem "frontal" do Pokémon). */
  front_default: string | null;

  /** Outras artes oficiais, usadas como alternativa quando necessário. */
  other?: {
    'official-artwork'?: {
      front_default: string | null;
    };
  };
}

export interface Pokemon {
  /** ID do Pokémon retornado pela API. */
  id: number;

  /** Nome do Pokémon (sempre em letras minúsculas na API). */
  name: string;

  /** Peso em hectogramas (hg). Para exibir em kg, dividir por 10. */
  weight: number;

  /** Imagens (sprites) do Pokémon. */
  sprites: PokemonSprites;
}
