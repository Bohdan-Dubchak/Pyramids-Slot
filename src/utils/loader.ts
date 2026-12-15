import {Assets} from "pixi.js";

interface AssetItem {
    alias: string;
    src: string;
}

interface AssetBundle {
    name: string;
    assets: AssetItem[];
}

export interface AssetManifest {
    bundles: AssetBundle[];
}

export class AssetsLoader {
    private onProgress?: (percent: number) => void;

    constructor(onProgress?: (percent: number) => void) {
        this.onProgress = onProgress;
    }

    async loaderAssets(manifest: AssetManifest): Promise<void> {
        await Assets.init({manifest});

        const total = manifest.bundles.length;
        let done = 0

        for (const bundle of manifest.bundles) {
            await Assets.loadBundle(bundle.name);
            done++;
            this.onProgress?.((done / total) * 100);
        }
    }
}