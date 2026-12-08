import type { Recipe } from "#lib/types/recipe.ts";
import { Category, Cuisine } from "#lib/types/recipe.ts";
import { Months } from "#lib/types/months.ts";

export const hakkeboffer: Recipe = {
    slug: "hakkeboffer-med-tabouleh",
    title: "Hakkebøffer med Tabouleh",
    shortDesc: "Hakkebøffen har været på ferie og er kommet hjem med feta og bulgursalat.",
    author: "Bjørn Nørgaard",
    prepTime: "PT15M",
    cookTime: "PT20M",
    totalTime: "PT35M",
    cuisine: Cuisine.Danish,
    yield: 4,
    categories: [ Category.Hovedretter, Category.Aftensmad ],
    datePublished: new Date(2026, Months.December, 8),
    nutrition: { kcalPerServing: 741, proteinG: 44, carbsG: 57, fatG: 38 },
    longDesc: "Opskriften er lånt fra et kort i en måltidskasse, men nu er den vores. Bøffer med feta indeni, frisk salat og en yoghurtdressing, så du kan lade som om det er sommer. Ingen brun sovs - vi klarer den nok.",
    ingredients: [
        { name: "Hakket oksekød", amount: { qty: 450, unit: "g" } },
        { name: "Bulgur", amount: { qty: 170, unit: "g" } },
        { name: "Fetaost", amount: { qty: 200, unit: "g" } },
        { name: "Yoghurt", amount: { qty: 150, unit: "g" } },
        { name: "Agurk", amount: { qty: 1, unit: "stk." } },
        { name: "Tomater", amount: { qty: 2, unit: "stk." } },
        { name: "Løg", amount: { qty: 2, unit: "stk." } },
        { name: "Citron", amount: { qty: 1, unit: "stk." } },
        { name: "Bredbladet persille", amount: { qty: 1, unit: "bundt" } },
        { name: "Æg", amount: { qty: 2, unit: "stk." }, scale: "round-up" },
        { name: "Rasp", amount: { qty: 50, unit: "g" } },
        { name: "Vand", amount: { qty: 4.5, unit: "dl", display: "4,5 dl" } },
        { name: "Olivenolie", amount: { qty: 2, unit: "spsk." }, note: "plus lidt til panden" },
        { name: "Tomatpuré", amount: { qty: 1, unit: "spsk." } },
        { name: "Bouillon", amount: { qty: 8, unit: "g" } },
        { name: "Oregano", amount: { qty: 1, unit: "tsk." } },
        { name: "Basilikum", amount: { qty: 1, unit: "tsk." } },
        { name: "Rosmarin", amount: { qty: 0.5, unit: "tsk." } },
        { name: "Timian", amount: { qty: 0.5, unit: "tsk." } },
        { name: "Hvidløgspulver", amount: { qty: 0.5, unit: "tsk." } },
        { name: "Chiliflager", amount: { qty: 0.25, unit: "tsk." } },
        { name: "Salt og peber" },
    ],
    steps: [
        {
            title: "Bulgur i badet",
            desc: "Kog {{Vand}} vand i en gryde. Smid bulgur, bouillon og lidt salt i, læg låg på og skru ned til middellav varme. Den skal have 9-10 minutter, eller til den har lidt bid endnu.",
            timers: [{ label: "Bulgur", minutes: 9, maxMinutes: 10 }],
        },
        {
            title: "Fingrene i farsen",
            desc: "Hak løgene fint. Bland kød, halvdelen af løgene, rasp, æg, tomatpuré, alle krydderierne og halvdelen af fetaen med salt og peber. Form en bøf til hver - retfærdighed er vigtigt.",
        },
        {
            title: "Bøf på panden",
            desc: "Lidt olivenolie på panden ved middelhøj varme. Bøfferne får 4-5 minutter på hver side. De er først færdige, når de er gennemstegte og ikke har antydningen af rødt indeni.",
            timers: [{ label: "Pr. side", minutes: 4, maxMinutes: 5 }],
        },
        {
            title: "Grøn yoghurt",
            desc: "Skær citronen i både og hak persillen. Rør yoghurten med et nip persille, et skvæt citronsaft, salt og peber. Så har du en dressing - flot klaret.",
        },
        {
            title: "Tabouleh, hva' behar?",
            desc: "Hak agurk og tomater fint og bland dem med bulguren og resten af løgene. Vend resten af persillen i sammen med olivenolie og citronsaft, og smag til med salt og peber. Har du kræsne unger ved bordet, så server grønsagerne ved siden af.",
        },
        {
            title: "Anret og nyd",
            desc: "Salat og bøf på tallerkenen, resten af fetaen på toppen og yoghurt henover. Server med de sidste citronbåde og se ud som om du har gjort dig umage.",
        },
    ],
};
