import type { PokemonListRes } from "@/features/pokemon/model/pokemon-res";
import { parsePokemonList } from "@/features/pokemon/service/parse-pokemon-list";
import { isSome } from "ts-utility-kit/option";
import { isErr, isOk } from "ts-utility-kit/result";
import { assert, describe, expect, it } from "vitest";

const response: PokemonListRes = {
    count: 1302,
    next: "https://pokeapi.co/api/v2/pokemon?offset=18&limit=18",
    previous: null,
    results: [
        {
            name: "bulbasaur",
            url: "https://pokeapi.co/api/v2/pokemon/1/"
        },
        {
            name: "mr-mime",
            url: "https://pokeapi.co/api/v2/pokemon/122/"
        }
    ]
};

describe("parsePokemonList", () => {
    it("APIリソースを表示用モデルへ変換する", () => {
        const result = parsePokemonList(response);

        assert(isOk(result));
        assert(isSome(result.value));

        expect(result.value.value).toEqual([
            {
                id: 1,
                name: "bulbasaur",
                displayName: "Bulbasaur",
                imageUrl:
                    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/1.png"
            },
            {
                id: 122,
                name: "mr-mime",
                displayName: "Mr Mime",
                imageUrl:
                    "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/122.png"
            }
        ]);
    });

    it("リソースURLからIDを取得できない場合はparse errorを返す", () => {
        const result = parsePokemonList({
            ...response,
            results: [{ name: "missingno", url: "invalid-url" }]
        });

        assert(isErr(result));
        expect(result.err.status).toBe(8000);
    });
});
