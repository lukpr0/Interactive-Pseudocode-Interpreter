import Type from "../Type.js";
import PseudoArray from "../Types/PseudoArray.js";
import PseudoDict from "../Types/PseudoDict.js";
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