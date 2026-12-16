import type {AssetManifest} from "./utils/loader.ts";

export const manifest: AssetManifest = {
    bundles: [
        {
            name: "gameAssets",
            assets: [
                {alias: 'bg', src: "assets/background/Background_root.jpg"},
                {alias: 'frame', src: "assets/background/game_machine.png"}
            ]
        },
    ],
};