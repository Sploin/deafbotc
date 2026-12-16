/// <reference types="@workadventure/iframe-api-typings" />

import { bootstrapExtra } from "@workadventure/scripting-api-extra";

// Blood on the Clocktower – Deafmeeples
WA.onInit().then(() => {
    bootstrapExtra().catch(e => console.error(e));
}).catch(e => console.error(e));

export {};
