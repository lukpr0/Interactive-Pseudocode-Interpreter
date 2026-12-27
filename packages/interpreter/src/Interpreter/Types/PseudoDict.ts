import Slot from "../Slot.js";
import Type, { asKey, toSimpleString } from "../Type.js";
import type { Value } from "../Value.js";
import PseudoNil from "./PseudoNil.js";

export default class PseudoDict {

    type: Type.Dict = Type.Dict
    values: Map<string, Slot>
    keys: Map<string, Slot>

    constructor() {
        this.values = new Map();
        this.keys = new Map();
    }
    
    toString(): string {
        return toSimpleString(this);
    }

    toDebugString(): string {
        return `Dict { value: ${this.values} }`
    }
    
    getSlot(index: Value): Slot {
        const key = index.asKey();
        if (!this.hasKey(key)) {
            this.add(index, new PseudoNil())
        }
        const element = this.values.get(key)!;
        return element;
    }
    
    get(index: Value): Value {
        const key = index.asKey();
        const element = this.values.get(key);
        if (!element) {
            return new PseudoNil();
        }
        return element.value;
    }

    add(index: Value, value: Value) {
        const key = index.asKey();
        this.keys.set(key, new Slot(index));
        this.values.set(key, new Slot(value));
    }

    delete(index: Value) {
        const key = index.asKey();
        this.keys.delete(key);
        this.values.delete(key);
    }

    hasKey(index: string): boolean {
        return this.values.has(index);
    }
    
    asKey(): string {
        return asKey(this);
    }

}