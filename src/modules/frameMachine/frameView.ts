import {View} from "../../utils/view.ts";
import {Assets, Container, Sprite} from "pixi.js";
import type {ResizeData} from "../../utils/resizeManager.ts";
import {GAME_CONFIG} from "../../config/game.ts";

export class FrameView extends View {
    private frame!: Sprite;

    constructor(parent: Container, resizeDate: ResizeData) {
        super(parent, resizeDate);

        this.createFrame();
    }

    private createFrame(): void {
        this.frame = new Sprite(Assets.get('frame'));
        this.position.set(GAME_CONFIG.DESIGN_WIDTH / 2, GAME_CONFIG.DESIGN_HEIGHT / 1.88);
        this.frame.anchor.set(0.5);
        this.frame.height = GAME_CONFIG.FRAME_OFFSET_Y;
        this.frame.width = GAME_CONFIG.FRAME_OFFSET_X;

        this.addChild(this.frame);
    }

    override onResize(size: ResizeData) {
        super.onResize(size);
        this.frame.width = size.width;
        this.frame.height = size.height;
    }
}