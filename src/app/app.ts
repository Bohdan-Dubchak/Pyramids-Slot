import {Application, Container, type ContainerChild} from "pixi.js";
import {AssetsLoader} from "../utils/loader.ts";
import {manifest} from "../mainifest.ts";
import {type ResizeData, ResizeManager} from "../utils/resizeManager.ts";
import {GAME_CONFIG} from "../config/game.ts";
import {BgView} from "../modules/bg/bgView.ts";
import {BgPresenter} from "../modules/bg/bgPresenter.ts";
import {FramePresenter} from "../modules/frameMachine/framePresenter.ts";
import {FrameView} from "../modules/frameMachine/frameView.ts";

export class App extends Application {
    private readonly gameRoot: Container<ContainerChild> = new Container();

    async initGame(): Promise<void> {
        this.stage.addChild(this.gameRoot);

        const resizeManager = ResizeManager.getInstance();
        resizeManager.registerUI(this);
        this.onResize(resizeManager.getResizeData());

        await this.loaderAssets();
        this.registerBg();
        this.registerFrameMachine();
    }

    private async loaderAssets(): Promise<void> {
        const loader = new AssetsLoader();
        await loader.loaderAssets(manifest);
    }

    private registerBg(): void {
        const presenter = new BgPresenter();
        const parent = new Container();
        this.gameRoot.addChild(parent);
        presenter.initView(BgView, parent);
    }

    private registerFrameMachine(): void {
        const presenter = new FramePresenter();
        const parent = new Container();
        this.gameRoot.addChild(parent);
        presenter.initView(FrameView, parent);
    }

    onResize({width, height}: ResizeData): void {
        const {DESIGN_WIDTH, DESIGN_HEIGHT} = GAME_CONFIG;
        const scale = Math.min(width / DESIGN_WIDTH, height / DESIGN_HEIGHT);

        this.gameRoot.scale.set(scale);
        this.gameRoot.position.set(
            (width - DESIGN_WIDTH * scale) / 2,
            (height - DESIGN_HEIGHT * scale) / 2,
        );
    }
}