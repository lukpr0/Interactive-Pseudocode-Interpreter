import Type from "../Type.js";
import { PseudoNil, PseudoSet } from "../Types";
import type { Value } from "../Value.js";
import BuiltInFunction from "./BuiltInFunction.js";

export class TakeFunction extends BuiltInFunction {
    constructor() {
        super('take', [[Type.Set]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoSet;
        const set = arg.values;
        const entry = set.entries().next();
        if (entry.value) {
            const key = entry.value[0];
            const value = entry.value[1].value;
            set.delete(key);
            return value;
        } else {
            return new PseudoNil();
        }
    }
}