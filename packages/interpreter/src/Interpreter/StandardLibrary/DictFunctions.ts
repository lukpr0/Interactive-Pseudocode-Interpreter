import Type, { ALL_TYPES } from "../Type.js";
import PseudoArray from "../Types/PseudoArray.js";
import PseudoDict from "../Types/PseudoDict.js";
import PseudoNil from "../Types/PseudoNil.js";
import type { Value } from "../Value.js";
import BuiltInFunction from "./BuiltInFunction.js";

export class DictConstructor extends BuiltInFunction {
    constructor() {
        super('Dict', []);
    }

    implementation(): Value {
        const dict = new PseudoDict();
        return dict;
    }
}

export class DictKeys extends BuiltInFunction {
    constructor() {
        super('keys', [[Type.Dict]]);
    }

    implementation(args: Value[]): Value {
        const keys = new PseudoArray();
        const dict = args[0] as PseudoDict;
        for (const key of dict.keys.values()) {
            keys.push(key.value);
        }
        return keys;
    }
}

export class DictValues extends BuiltInFunction {
    constructor() {
        super('values', [[Type.Dict]]);
    }

    implementation(args: Value[]): Value {
        const keys = new PseudoArray();
        const dict = args[0] as PseudoDict;
        for (const key of dict.values.values()) {
            keys.push(key.value);
        }
        return keys;
    }
}

export class DeleteFunction extends BuiltInFunction {
    constructor() {
        super('delete', [[Type.Dict], ALL_TYPES]);
    }

    implementation(args: Value[]): Value {
        const dict = args[0] as PseudoDict;
        const value = args[1] as Value;
        dict.delete(value);
        return new PseudoNil();
    }
}