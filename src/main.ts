/// <reference types="@workadventure/iframe-api-typings" />

import { bootstrapExtra } from "@workadventure/scripting-api-extra";

// Blood on the Clocktower – Deafmeeples
// Alles wat je moet weten staat in beeld: geen geluidssignalen nodig.

type Fase = "dag" | "nacht";

// Tekstbord dat verschijnt als je een ruimte binnenloopt.
const BORDEN: Record<string, string> = {
    townsquare: "🏛️ PLEIN – hier praat en stemt iedereen samen.",
    storyteller: "📜 STORYTELLER – hier spreekt de storyteller je 1-op-1 tijdens de nacht.",
    "fluisterhoek-1": "🤫 FLUISTERHOEK 1 – privé overleg, alleen wie hier staat ziet je.",
    "fluisterhoek-2": "🤫 FLUISTERHOEK 2 – privé overleg, alleen wie hier staat ziet je.",
    "fluisterhoek-3": "🤫 FLUISTERHOEK 3 – privé overleg, alleen wie hier staat ziet je.",
    slaapzaal: "😴 SLAAPZAAL – stille zone. Wacht hier tot de storyteller je ophaalt.",
    "script-en-rollen": "📖 SCRIPTKAMER – lees het script en de rollen.",
};

const BANNER_ID = "botc-fase";

function toonFase(fase: Fase, bijStart = false) {
    if (fase === "nacht") {
        WA.ui.banner.openBanner({
            id: BANNER_ID,
            text: "🌙 HET IS NACHT – ga naar de slaapzaal en wacht tot de storyteller je ophaalt.",
            bgColor: "#1b1f3b",
            textColor: "#ffffff",
            closable: false,
        });
    } else if (!bijStart) {
        WA.ui.banner.openBanner({
            id: BANNER_ID,
            text: "☀️ HET IS DAG – iedereen naar het plein!",
            bgColor: "#f2c14e",
            textColor: "#1b1f3b",
            closable: true,
            timeToClose: 20000,
        });
    } else {
        WA.ui.banner.closeBanner();
    }
}

function huidigeFase(): Fase {
    return WA.state.loadVariable("fase") === "nacht" ? "nacht" : "dag";
}

WA.onInit().then(() => {
    // Tekstborden per ruimte
    for (const [gebied, tekst] of Object.entries(BORDEN)) {
        let bericht: { remove: () => void } | undefined;
        let timer: ReturnType<typeof setTimeout> | undefined;
        WA.room.area.onEnter(gebied).subscribe(() => {
            bericht?.remove();
            bericht = WA.ui.displayActionMessage({
                message: tekst + "  (SPATIE = sluiten)",
                type: "message",
                callback: () => { bericht = undefined; },
            });
            clearTimeout(timer);
            timer = setTimeout(() => { bericht?.remove(); bericht = undefined; }, 8000);
        });
        WA.room.area.onLeave(gebied).subscribe(() => {
            clearTimeout(timer);
            bericht?.remove();
            bericht = undefined;
        });
    }

    // Dag/nacht: zichtbaar signaal voor iedereen
    toonFase(huidigeFase(), true);
    WA.state.onVariableChange("fase").subscribe((waarde) => {
        toonFase(waarde === "nacht" ? "nacht" : "dag");
    });

    // Knop voor de storyteller (lessenaar linksboven in de storyteller-kamer)
    let knop: { remove: () => void } | undefined;
    WA.room.area.onEnter("dagnacht-knop").subscribe(() => {
        const volgende: Fase = huidigeFase() === "nacht" ? "dag" : "nacht";
        knop = WA.ui.displayActionMessage({
            message: volgende === "nacht"
                ? "Storyteller: druk op SPATIE om het NACHT te maken 🌙"
                : "Storyteller: druk op SPATIE om het DAG te maken ☀️",
            type: "warning",
            callback: () => {
                knop = undefined;
                WA.state.saveVariable("fase", volgende).catch(e => console.error(e));
            },
        });
    });
    WA.room.area.onLeave("dagnacht-knop").subscribe(() => {
        knop?.remove();
        knop = undefined;
    });

    bootstrapExtra().catch(e => console.error(e));
}).catch(e => console.error(e));

export {};
