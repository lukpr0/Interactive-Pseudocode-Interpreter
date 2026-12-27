import Type, { ALL_TYPES } from "../Type.js";
import type { Value } from "../Value.js";
import BuiltInFunction from "./BuiltInFunction.js";
import { PseudoArray, PseudoInteger, PseudoNil, PseudoString } from '../Types/index.js'
import { BuiltInTypeError } from "../Errors/BuiltInTypeError.js";

export class ArrayConstructor extends BuiltInFunction {

    constructor() {
        super('Array', [[Type.Integer], ALL_TYPES])
    }

    implementation(args: Value[]): Value {
        const count = args[0] as PseudoInteger;
        const value = args[1] as Value;

        const array = new PseudoArray();
        for (let i = 0; i < count.value; i++) {
            array.push(value);
        }
        return array;
    }

}

export class LengthFunction extends BuiltInFunction {

    constructor() {
        super('len', undefined)
    }
    
    eval(args: Value[]): Value {
        return this.implementation(args);
    }

    implementation(args: Value[]): Value {
        if (args[0]?.type == Type.Array || args[0]?.type == Type.String) {
            return new PseudoInteger(BigInt(args[0].value.length))
        } else if (args[0]?.type == Type.Set || args[0]?.type == Type.Dict) {
            return new PseudoInteger(BigInt(args[0].values.size))
        }
        throw new BuiltInTypeError([Type.Array, Type.String, Type.Set, Type.Dict], args[0]!.type)
    }

    public getArgCount(): number {
        return 1;
    }

}

export class PushFunction extends BuiltInFunction {
    constructor() {
        super('push', [[Type.Array], ALL_TYPES])
    }

    implementation(args: Value[]): Value {
        const array = args[0] as PseudoArray;
        const value = args[1] as Value 
        array.push(value)
        return new PseudoNil()
    }
}

export class PopFunction extends BuiltInFunction {
    constructor() {
        super('pop', [[Type.Array]]);
    }

    implementation(args: Value[]): Value {
        const array = args[0] as PseudoArray;
        return array.pop();
    }
}

export class DequeueFunction extends BuiltInFunction {
    constructor() {
        super('dequeue', [[Type.Array]]);
    }

    implementation(args: Value[]): Value {
        const array = args[0] as PseudoArray;
        return array.dequeue();
    }
}

export class ConcatFunction extends BuiltInFunction {
    constructor() {
        super('concat', [[Type.Array], [Type.Array]]);
    }

    implementation(args: Value[]): Value {
        const first = args[0] as PseudoArray;
        const second = args[1] as PseudoArray;

        const result = new PseudoArray();
        for (const slot of first.value) {
            const value = slot.value;
            result.push(value);
        }
        for (const slot of second.value) {
            const value = slot.value;
            result.push(value);
        }

        return result;
    }
}

export class JoinFunction extends BuiltInFunction {
    constructor() {
        super('join', [[Type.Array], [Type.String]]);
    }

    implementation(args: Value[]): Value {
        const array = args[0] as PseudoArray;
        const join = args[1] as PseudoString;
        const result = array.value
            .map(slot => slot.value.toString())
            .join(join.value);

        return new PseudoString(result);
    }
}

export class ReverseFunction extends BuiltInFunction {
    constructor() {
        super('reverse', [[Type.Array, Type.String]]);
    }

    implementation(args: Value[]) {
        const arg = args[0] as PseudoArray | PseudoString;
        if (arg!.type == Type.Array) {
            const array = arg.value;
            const reversed = new PseudoArray();
            for (let i = array.length - 1; i >= 0; i--) {
                reversed.push(array[i]?.value!);
            }
            return reversed;
        }
        const string = arg.value
            .split("")
            .reverse()
            .join("");
        return new PseudoString(string);
    }
}