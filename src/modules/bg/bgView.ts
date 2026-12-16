import {View} from "../../utils/view.ts";
import {Container, Sprite, Assets} from "pixi.js";
import type {ResizeData} from "../../utils/resizeManager.ts";
import {GAME_CONFIG} from "../../config/game.ts";

export class BgView extends View {
    private bg!: Sprite;

    constructor(parent: Container, resizeDate: ResizeData) {
        super(parent, resizeDate);

        this.createBg();
    }

    private createBg(): void {
        this.bg = new Sprite(Assets.get("bg"));
        this.bg.position.set(GAME_CONFIG.DESIGN_WIDTH / 2, GAME_CONFIG.DESIGN_HEIGHT / 2);
        this.bg.anchor.set(0.5);
        this.bg.width = GAME_CONFIG.WIDTH;
        this.bg.height = GAME_CONFIG.HEIGHT;

        this.addChild(this.bg);
    }

    override onResize(size: ResizeData) {
        super.onResize(size);
        this.bg.width = size.width;
        this.bg.height = size.height;
    }
}