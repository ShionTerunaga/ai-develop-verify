import { hasParseFetcher } from "@/services/fetcher-get";
import type { FetcherError } from "@/shared/error/fetcher";
import { createSome, type Option } from "ts-utility-kit/option";
import type { Result } from "ts-utility-kit/result";
import { pokemonListScheme } from "../model/pokemon-res";
import type { PokemonView } from "../model/pokemon-view";
import { parsePokemonList } from "./parse-pokemon-list";

const pokemonListUrl = "https://pokeapi.co/api/v2/pokemon?limit=18&offset=0";

export async function getPokemonList(): Promise<
    Result<Option<Array<PokemonView>>, FetcherError>
> {
    return await hasParseFetcher({
        url: createSome(pokemonListUrl),
        scheme: pokemonListScheme,
        parse: parsePokemonList,
        cache: "force-cache"
    });
}
