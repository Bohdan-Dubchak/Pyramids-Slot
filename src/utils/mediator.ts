import {GLOBAL_EMITTER} from "./eventEmitter.ts";
import {Proxy} from "../modules/proxy/proxy.ts";
import type {Container} from "pixi.js";
import {ResizeManager} from "./resizeManager.ts";
import type {NotificationName} from "../config/notifications.ts";

export class BaseMediator {
    protected emitter = GLOBAL_EMITTER;
    protected proxy = Proxy.getInstance();
    protected view: unknown;

    initView(ViewClass: any, parent: Container): void {
        const resizeManager = ResizeManager.getInstance();
        this.view = new ViewClass(parent, resizeManager.getResizeData());
    }

    protected sendNotification(notification: NotificationName, date?: unknown): void {
        this.emitter.emit(notification, date);
    }

    protected subscribeToNotification(notification: NotificationName, callback: (data: unknown) => void): void {
        this.emitter.on(notification, callback);
    }
}