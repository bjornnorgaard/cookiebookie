import type { Recipe } from "#lib/types/recipe.ts";
import { Category, Cuisine } from "#lib/types/recipe.ts";
import { Months } from "#lib/types/months.ts";

export const alooGobi: Recipe = {
    slug: "aloo-gobi",
    title: "Aloo Gobi",
    shortDesc: "Kartofler og blomkål på dannelsesrejse til Indien. De kommer hjem som helt nye mennesker.",
    author: "Bjørn Nørgaard",
    prepTime: "PT15M",
    cookTime: "PT30M",
    totalTime: "PT45M",
    cuisine: Cuisine.Indian,
    yield: 4,
    categories: [ Category.Hovedretter, Category.Aftensmad ],
    datePublished: new Date(2026, Months.December, 8),
    diets: ['vegetarian'],
    nutrition: { kcalPerServing: 712, proteinG: 20, carbsG: 134, fatG: 14 },
    longDesc: "Endnu et kort fra måltidskassen, som nu er vores. Aloo betyder kartoffel og gobi betyder blomkål - så har du også lært noget i dag. Ovnen tager det hårde slæb, mens du hygger dig med en gryde sauce. Chilien kan sagtens blive væk, hvis nogen ved bordet er sarte.",
    ingredients: [
        { name: "Kartofler", amount: { qty: 1000, unit: "g" } },
        { name: "Blomkål", amount: { qty: 550, unit: "g" } },
        { name: "Basmatiris", amount: { qty: 300, unit: "g" } },
        { name: "Løg", amount: { qty: 4, unit: "stk." } },
        { name: "Tomater", amount: { qty: 4, unit: "stk." } },
        { name: "Hvidløg", amount: { qty: 4, unit: "fed" } },
        { name: "Ingefær", amount: { qty: 4, unit: "tsk." } },
        { name: "Chili", amount: { qty: 1, unit: "stk." }, note: "kan undværes" },
        { name: "Spidskommen", amount: { qty: 2, unit: "tsk." } },
        { name: "Stødt koriander", amount: { qty: 2, unit: "tsk." } },
        { name: "Gurkemeje", amount: { qty: 1, unit: "tsk." } },
        { name: "Karry", amount: { qty: 1, unit: "tsk." } },
        { name: "Stødt fennikel", amount: { qty: 0.5, unit: "tsk." } },
        { name: "Stødt kardemomme", amount: { qty: 0.5, unit: "tsk." } },
        { name: "Muskatnød", amount: { qty: 0.25, unit: "tsk." } },
        { name: "Frisk koriander", amount: { qty: 1, unit: "bundt" } },
        { name: "Yoghurt", amount: { qty: 150, unit: "g" } },
        { name: "Ananaschutney", amount: { qty: 80, unit: "g" } },
        { name: "Vand til ris", amount: { qty: 6, unit: "dl" } },
        { name: "Vand til sauce", amount: { qty: 4, unit: "dl" } },
        { name: "Olivenolie", amount: { qty: 2, unit: "spsk." } },
        { name: "Salt og peber" },
    ],
    steps: [
        {
            title: "Ris i hi",
            desc: "Tænd ovnen på 240 grader, eller 220 med varmluft. Kog {{Vand til ris}} vand, smid ris og lidt salt i og lad det koge under låg ved middellav varme i 10 minutter. Så tages gryden af varmen, hvor den hviler i 10 minutter mere. Låget bliver på - ingen smugkig!",
            timers: [{ label: "Ris", minutes: 10 }],
        },
        {
            title: "Tern og buketter",
            desc: "Skær kartoflerne i 2 cm tern (skrællen bliver på) og blomkålen i 3 cm buketter. Ud på en plade med bagepapir, lidt olivenolie, salt og peber, og vend rundt. Brug hellere to plader end at stable. De skal have 20-25 minutter, eller til de er møre.",
            timers: [{ label: "Ovn", minutes: 20, maxMinutes: 25 }],
        },
        {
            title: "Snittetid",
            desc: "Mens ovnen arbejder, skal du også. Løg i tynde halve skiver, hvidløg og ingefær rives fint, chilien flækkes, befries for kerner og hakkes. Tomat og koriander hakkes fint.",
        },
        {
            title: "Løg i front",
            desc: "Lidt olivenolie i en gryde ved middelhøj varme. Løgene får 3-4 minutter med salt, til de er bløde i knæene.",
            timers: [{ label: "Løg", minutes: 3, maxMinutes: 4 }],
        },
        {
            title: "Sovsemageren",
            desc: "Smid tomat, chili, hvidløg, ingefær og alle krydderierne i til løgene og steg i 4-5 minutter. Skru ned til middel, hæld {{Vand til sauce}} vand ved og lad det simre 2-3 minutter, til det tykner lidt.",
            timers: [
                { label: "Steg", minutes: 4, maxMinutes: 5 },
                { label: "Simre", minutes: 2, maxMinutes: 3 },
            ],
        },
        {
            title: "Familiesammenføring",
            desc: "Vend de bagte grønsager og koriander ned i saucen. Nu ligner det noget.",
        },
        {
            title: "Anret og nyd",
            desc: "Ris og aloo gobi i dybe tallerkener, en klat chutney og en klat yoghurt på toppen. Velbekomme!",
        },
    ],
};
