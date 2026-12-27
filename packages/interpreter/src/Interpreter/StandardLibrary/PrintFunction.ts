import type PrintObserver from "../PrintObserver.js";
import { ALL_TYPES } from "../Type.js";
import { PseudoNil } from "../Types/index.js";
import type { Value } from "../Value.js";
import BuiltInFunction from "./BuiltInFunction.js";

export default class PrintFunction extends BuiltInFunction {

    observers: PrintObserver[]

    constructor() {
        super('print', [ALL_TYPES]);
        this.observers = []
    }

    implementation(args: Value[]): Value {
        const message = args[0] as Value;
        this.notify(message.toString());
        return new PseudoNil();
    }

    addObserver(observer: PrintObserver) {
        this.observers.push(observer)
    }

    notify(message: string) {
        for (const observer of this.observers) {
            observer.update(message)
        }
    }

}