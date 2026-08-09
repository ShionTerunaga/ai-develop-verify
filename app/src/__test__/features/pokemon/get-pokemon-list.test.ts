import { getPokemonList } from "@/features/pokemon";
import { isSome } from "ts-utility-kit/option";
import { isErr, isOk } from "ts-utility-kit/result";
import { assert, beforeEach, describe, expect, it, vi } from "vitest";

const mockFetch = vi.fn();

describe("getPokemonList", () => {
    beforeEach(() => {
        vi.clearAllMocks();
        vi.stubGlobal("fetch", mockFetch);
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
        expect(mockFetch).toHaveBeenCalledWith(
            "https://pokeapi.co/api/v2/pokemon?limit=18&offset=0",
            { cache: "force-cache" }
        );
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
