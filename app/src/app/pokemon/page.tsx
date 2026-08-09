import { PokemonListView, getPokemonList } from "@/features/pokemon";
import { Box, Heading } from "@/lib/ui";
import { ja } from "@/shared/lang/ja";
import { isNone } from "ts-utility-kit/option";
import { isErr } from "ts-utility-kit/result";
import pokemonPageStyle from "./page.css";

export const metadata = {
    title: ja.app.pokemon.title,
    description: ja.app.pokemon.metaDescription
};

async function PokemonPage() {
    const result = await getPokemonList();

    if (isErr(result)) {
        return (
            <Box as="main" className={pokemonPageStyle.statusPage}>
                <Heading color="textWhite">{ja.app.pokemon.errorTitle}</Heading>
                <p>{ja.app.pokemon.error}</p>
            </Box>
        );
    }

    if (isNone(result.value)) {
        return (
            <Box as="main" className={pokemonPageStyle.statusPage}>
                <Heading color="textWhite">{ja.app.pokemon.title}</Heading>
                <p>{ja.app.pokemon.noData}</p>
            </Box>
        );
    }

    return <PokemonListView pokemon={result.value.value} />;
}

export default PokemonPage;
