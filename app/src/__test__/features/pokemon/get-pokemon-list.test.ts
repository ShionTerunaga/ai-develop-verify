import { getPokemonList } from "@/features/pokemon/service/get-pokemon-list";
import { appConfig } from "@/shared/config/config";
import { createNone, createSome, isSome } from "ts-utility-kit/option";
import { isErr, isOk } from "ts-utility-kit/result";
import { assert, beforeEach, describe, expect, it, vi } from "vitest";

const mockFetch = vi.fn();
const pokemonApiUrl = "https://pokeapi.co/api/v2/pokemon?limit=18&offset=0";

describe("getPokemonList", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
        mockFetch.mockReset();
        vi.stubGlobal("fetch", mockFetch);
        vi.spyOn(appConfig, "pokemonApiUrl", "get").mockReturnValue(
            createSome(pokemonApiUrl)
        );
    });

    it("PokeAPIの一覧をforce-cacheで取得する", async () => {
        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({
                count: 1302,
                next: "https://pokeapi.co/api/v2/pokemon?offset=18&limit=18",
                previous: null,
                results: [
                    {
                        name: "bulbasaur",
                        url: "https://pokeapi.co/api/v2/pokemon/1/"
                    }
                ]
            })
        });

        const result = await getPokemonList();

        assert(isOk(result));
        assert(isSome(result.value));
        expect(result.value.value[0]?.displayName).toBe("Bulbasaur");
        expect(result.value.value[0]?.imageUrl).toBe(
            "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
        );
        expect(mockFetch).toHaveBeenCalledWith(pokemonApiUrl, {
            cache: "force-cache"
        });
    });

    it("APIのURLを設定していない場合はerrorを返す", async () => {
        vi.spyOn(appConfig, "pokemonApiUrl", "get").mockReturnValue(
            createNone()
        );

        const result = await getPokemonList();

        assert(isErr(result));
        expect(result.err.status).toBe(4040);
        expect(result.err.message).toBe("APIのURLが設定されていません");
        expect(mockFetch).not.toHaveBeenCalled();
    });

    it("レスポンスがschemaと一致しない場合はerrorを返す", async () => {
        mockFetch.mockResolvedValue({
            ok: true,
            status: 200,
            json: async () => ({ results: [{ name: 1 }] })
        });

        const result = await getPokemonList();

        assert(isErr(result));
        expect(result.err.status).toBe(5000);
    });
});
