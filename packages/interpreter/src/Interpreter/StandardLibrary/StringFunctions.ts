import Type from "../Type.js";
import { PseudoArray, PseudoFloat, PseudoInteger, PseudoString as PseudoString } from "../Types/index.js";
import type { Value } from "../Value.js";
import BuiltInFunction from "./BuiltInFunction.js";

export class CodepointFunction extends BuiltInFunction {

    constructor() {
        super('codepoint', [[Type.String]])
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoString;
        const value = arg.value.codePointAt(0);
        if (!value) {
            throw new Error("No codepoint for value");
        }
        return new PseudoInteger(BigInt(value));
    }

}

export class CharFunction extends BuiltInFunction {

    constructor() {
        super('char', [[Type.Integer]])
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoInteger;
        const value = String.fromCodePoint(Number(arg.value))
        return new PseudoString(value) 
    }

}

export class SubstringFunction extends BuiltInFunction {

    constructor() {
        super('substring', [[Type.String], [Type.Integer], [Type.Integer]]);
    }

    implementation(args: Value[]): Value {
        const string = args[0] as PseudoString;
        const start = args[1] as PseudoInteger;
        const end = args[2] as PseudoInteger;

        const result = string.value.substring(Number(start.value), Number(end.value));
        return new PseudoString(result);
    }

}

export class SplitFunction extends BuiltInFunction {

    constructor() {
        super('split', [[Type.String], [Type.String]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoString;
        const splitBy = args[1] as PseudoString;

        const splits = arg.value.split(splitBy.value);

        const result =  new PseudoArray();
        for (const split of splits) {
            result.push(new PseudoString(split));
        }

        return result;
    }

}

export class ParseFunction extends BuiltInFunction {
    constructor() {
        super('parse', [[Type.String]]);
    }

    implementation(args: Value[]): Value {
        const string = args[0] as PseudoString; 
        const number = Number.parseFloat(string.value);
        if (Number.isInteger(number)) {
            return new PseudoInteger(BigInt(number));
        } else {
            return new PseudoFloat(number);
        }
    }

}