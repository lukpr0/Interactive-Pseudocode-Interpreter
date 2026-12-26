import { BuiltInTypeError } from "../Errors";
import Type from "../Type.js";
import { PseudoNil } from "../Types";
import type { Value } from "../Value.js";
import BuiltInFunction from "./BuiltInFunction.js";

export class TakeFunction extends BuiltInFunction {
    constructor() {
        super(1, 'take');
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Set) {
            throw new BuiltInTypeError([Type.Set], args[0]?.type!);
        }
        let set = args[0].values;
        let entry = set.entries().next();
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