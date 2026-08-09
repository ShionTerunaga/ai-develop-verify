import { Box, Heading } from "@/lib/ui";
import { ja } from "@/shared/lang/ja";
import Image from "next/image";
import Link from "next/link";
import type { PokemonView } from "../../model/pokemon-view";
import pokemonListViewStyle from "./pokemon-list-view.css";

interface PokemonListViewProps {
    pokemon: Array<PokemonView>;
}

export function PokemonListView({ pokemon }: PokemonListViewProps) {
    return (
        <Box as="main" className={pokemonListViewStyle.page}>
            <Box className={pokemonListViewStyle.shell}>
                <header className={pokemonListViewStyle.header}>
                    <Link className={pokemonListViewStyle.backLink} href="/">
                        {ja.app.pokemon.backHome}
                    </Link>
                    <span className={pokemonListViewStyle.statusLight} />
                </header>

                <Box as="section" className={pokemonListViewStyle.screen}>
                    <div className={pokemonListViewStyle.eyebrow}>
                        <span className={pokemonListViewStyle.pokeball} />
                        {ja.app.pokemon.eyebrow}
                    </div>
                    <Heading className={pokemonListViewStyle.heading}>
                        {ja.app.pokemon.title}
                    </Heading>
                    <p className={pokemonListViewStyle.description}>
                        {ja.app.pokemon.description}
                    </p>
                    <p className={pokemonListViewStyle.resultCount}>
                        {pokemon.length} {ja.app.pokemon.resultUnit}
                    </p>

                    <ol className={pokemonListViewStyle.list}>
                        {pokemon.map((item) => (
                            <li
                                className={pokemonListViewStyle.card}
                                key={item.id}
                            >
                                <div
                                    className={pokemonListViewStyle.imageFrame}
                                >
                                    <Image
                                        alt={`${item.displayName}の公式アートワーク`}
                                        className={pokemonListViewStyle.image}
                                        height={220}
                                        sizes="(max-width: 520px) 70vw, (max-width: 800px) 34vw, 220px"
                                        src={item.imageUrl}
                                        width={220}
                                    />
                                </div>
                                <div className={pokemonListViewStyle.cardBody}>
                                    <span
                                        className={pokemonListViewStyle.number}
                                    >
                                        #{String(item.id).padStart(3, "0")}
                                    </span>
                                    <span className={pokemonListViewStyle.name}>
                                        {item.displayName}
                                    </span>
                                    <span
                                        className={pokemonListViewStyle.apiName}
                                    >
                                        {item.name}
                                    </span>
                                </div>
                            </li>
                        ))}
                    </ol>
                </Box>
            </Box>
        </Box>
    );
}
