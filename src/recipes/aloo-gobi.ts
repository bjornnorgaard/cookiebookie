import type { Recipe } from "#lib/types/recipe.ts";
import { Category, Cuisine } from "#lib/types/recipe.ts";
import { Months } from "#lib/types/months.ts";

export const alooGobi: Recipe = {
    slug: "aloo-gobi",
    title: "Aloo Gobi",
    shortDesc: "Blomkål, du rent faktisk gider spise. Ja, jeg er også overrasket.",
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
    longDesc: "Aloo er kartoffel, gobi er blomkål - nu kan du spille klog ved bordet, og det ved jeg, du gør. Har du det stramt med blomkål, er det fordi nogen har kogt den ihjel for dig. Her bliver den bagt og druknet i krydderier, som et ordentligt menneske ville gøre det.",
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
            title: "Rør ikke ved låget",
            desc: "Ovnen tændes på 240 grader, eller 220 med varmluft. Kog {{Vand til ris}} vand, hæld ris og lidt salt i, og giv dem 10 minutter under låg ved middellav varme. Så af varmen og 10 minutter mere i fred. Løfter du låget for at kigge, har du ikke fortjent ris.",
            timers: [{ label: "Ris", minutes: 10 }],
        },
        {
            title: "Skrællen bliver, brok dig til en anden",
            desc: "Kartofler i 2 cm tern og blomkål i 3 cm buketter - find bare linealen frem. Fordel på bagepapir med lidt olivenolie, salt og peber, og vend rundt. Stabler du dem, får du dampet tristhed, så brug to plader. 20-25 minutter, til de er møre.",
            timers: [{ label: "Ovn", minutes: 20, maxMinutes: 25 }],
        },
        {
            title: "Ingen pause til dig",
            desc: "Troede du, at du skulle sidde ned? Løg i tynde halve skiver, hvidløg og ingefær på rivejernet (pas på knoerne), chilien flækkes og mister kernerne, og tomat og koriander hakkes fint. Pil dig ikke i øjet bagefter. Jeg mener det.",
        },
        {
            title: "Tudetid",
            desc: "Lidt olivenolie i en gryde ved middelhøj varme. Løgene får salt og 3-4 minutter, til de har opgivet al modstand.",
            timers: [{ label: "Løg", minutes: 3, maxMinutes: 4 }],
        },
        {
            title: "Nu dufter her endelig af noget",
            desc: "Tomat, chili, hvidløg, ingefær og alle krydderierne ned til løgene i 4-5 minutter. Skru ned til middel, hæld {{Vand til sauce}} vand ved og lad det simre 2-3 minutter, til det gider hænge sammen.",
            timers: [
                { label: "Steg", minutes: 4, maxMinutes: 5 },
                { label: "Simre", minutes: 2, maxMinutes: 3 },
            ],
        },
        {
            title: "Alle mand i gryden",
            desc: "Vend de bagte grønsager og koriander i saucen. Smag på en kartoffel, bare for kvalitetens skyld. Og så lige en til.",
        },
        {
            title: "Slå dig løs",
            desc: "Ris og aloo gobi i dybe tallerkener, chutney og yoghurt på toppen. Spørger nogen, hvor kødet er, må de gerne tage opvasken.",
        },
    ],
};
