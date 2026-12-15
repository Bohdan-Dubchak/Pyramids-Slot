import {App} from "./app/app.ts";
import {Application} from "pixi.js";

declare global {
    var __PIXI_APP__: Application | undefined;
}

const app = new App()
await app.init({
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#272525',
    resizeTo: window
})

document.body.appendChild(app.canvas);
await app.initGame();
globalThis.__PIXI_APP__ = app;