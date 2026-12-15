import {Application, Container, type ContainerChild} from "pixi.js";

export class App extends Application {
    private readonly gameRoot: Container<ContainerChild> = new Container();

   async initGame(): Promise<void> {

   }
}