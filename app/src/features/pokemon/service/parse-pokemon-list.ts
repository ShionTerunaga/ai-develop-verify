import { createFetcherError, type FetcherError } from "@/shared/error/fetcher";
import { createSome, type Option } from "ts-utility-kit/option";
import { createErr, createOk, type Result } from "ts-utility-kit/result";
import type { PokemonListRes } from "../model/pokemon-res";
import type { PokemonView } from "../model/pokemon-view";

const pokemonIdPattern = /\/pokemon\/(\d+)\/?$/;
const officialArtworkBaseUrl =
    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork";

function formatPokemonName(name: string): string {
    return name
        .split("-")
        .map((part) => `${part.charAt(0).toUpperCase()}${part.slice(1)}`)
        .join(" ");
}

export function parsePokemonList(
    response: PokemonListRes
): Result<Option<Array<PokemonView>>, FetcherError> {
    const pokemon: Array<PokemonView> = [];

    for (const item of response.results) {
        const idMatch = pokemonIdPattern.exec(item.url);

        if (!idMatch) {
            return createErr(createFetcherError.returnParseError);
        }

        pokemon.push({
            id: Number(idMatch[1]),
            name: item.name,
            displayName: formatPokemonName(item.name),
            imageUrl: `${officialArtworkBaseUrl}/${idMatch[1]}.png`
        });
    }

    return createOk(createSome(pokemon));
}
