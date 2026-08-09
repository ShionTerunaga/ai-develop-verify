import * as v from "valibot";

export const pokemonListScheme = v.strictObject({
    count: v.number(),
    next: v.nullable(v.string()),
    previous: v.nullable(v.string()),
    results: v.array(
        v.strictObject({
            name: v.string(),
            url: v.string()
        })
    )
});

export type PokemonListRes = v.InferOutput<typeof pokemonListScheme>;
