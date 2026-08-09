import { hasParseFetcher } from "@/services/fetcher-get";
import { appConfig } from "@/shared/config/config";
import type { FetcherError } from "@/shared/error/fetcher";
import type { Option } from "ts-utility-kit/option";
import type { Result } from "ts-utility-kit/result";
import { pokemonListScheme } from "../model/pokemon-res";
import type { PokemonView } from "../model/pokemon-view";
import { parsePokemonList } from "./parse-pokemon-list";

export async function getPokemonList(): Promise<
    Result<Option<Array<PokemonView>>, FetcherError>
> {
    return await hasParseFetcher({
        url: appConfig.pokemonApiUrl,
        scheme: pokemonListScheme,
        parse: parsePokemonList,
        cache: "force-cache"
    });
}
