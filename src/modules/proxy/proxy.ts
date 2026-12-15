export class Proxy {
    private static instance: Proxy | null = null;

    constructor() {

    }

    static getInstance() {
        if (Proxy.instance === null) {
            Proxy.instance = new Proxy();
        }

        return Proxy.instance;
    }
}