import {Container} from "pixi.js";
import type {ResizeData} from "./resizeManager.ts";
import {GLOBAL_EMITTER} from "./eventEmitter.ts";

export class View extends Container {
    protected size: ResizeData;
    protected emitter = GLOBAL_EMITTER;

    constructor(parent: Container, resizeDate: ResizeData) {
        super();
        this.size =resizeDate;
        parent.addChild(this);
    }

    onResize(size: ResizeData): void {
        this.size = size;
    }

    isLandscape(): boolean {
        return this.size.width >= this.size.height;
    }
}