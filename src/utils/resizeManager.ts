export interface ResizeData {
    width: number;
    height: number;
    aspectRatio: number;
}

interface Resizable {
    onResize(data: ResizeData): void;
}

export class ResizeManager {
    private static instance: ResizeManager | null = null;
    private listUI: Resizable[] = [];
    private resizeData: ResizeData = this.readSize();

    private constructor() {
        window.addEventListener('resize', () => {
            setTimeout(() => {
                this.resizeData = this.readSize();
                this.listUI.forEach(ui => ui.onResize(this.resizeData));
            }, 0)
        })

        window.dispatchEvent(new Event("resize"));
    }

    static getInstance(): ResizeManager {
        if (!ResizeManager.instance) {
            ResizeManager.instance = new ResizeManager();
        }
        return ResizeManager.instance;
    }

    registerUI(view: Resizable): void {
        this.listUI.push(view);
    }

    getResizeData(): ResizeData {
        return this.resizeData;
    }

    private readSize(): ResizeData {
        return {
            width: window.innerWidth,
            height: window.innerHeight,
            aspectRatio: window.innerWidth / window.innerHeight,
        };
    }
}