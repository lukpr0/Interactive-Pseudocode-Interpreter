import Type from "../Type.js"
import { PseudoFloat, PseudoInteger} from "../Types/index.js"
import type { Value } from "../Value.js"
import BuiltInFunction from "./BuiltInFunction.js"

type PseudoNumber = PseudoInteger | PseudoFloat;

export class FloorFunction extends BuiltInFunction {
    constructor() {
        super('floor', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoInteger | PseudoFloat;
        const value = Math.floor(Number(arg.value));
        return new PseudoInteger(BigInt(value));
    }
}

export class CeilFunction extends BuiltInFunction {
    constructor() {
        super('ceil', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoInteger | PseudoFloat;
        const value = Math.ceil(Number(arg.value));
        return new PseudoInteger(BigInt(value));
    }
}

export class SquarerootFunction extends BuiltInFunction {
    constructor() {
        super('sqrt', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoNumber
        const value = Math.sqrt(Number(arg));
        return new PseudoFloat(value);
    }
}

export class PowFunction extends BuiltInFunction {
    constructor() {
        super('pow', [[Type.Integer, Type.Float], [Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const base = args[0] as PseudoNumber;
        const exponent = args[1] as PseudoNumber;
        if (base.type == Type.Integer && exponent.type == Type.Integer) {
            return new PseudoInteger(BigInt(base.value ** exponent.value))
        }
        return new PseudoFloat(Number(base.value) ** Number(exponent.value));
    }
}

export class MaxFunction extends BuiltInFunction {
    constructor() {
        super('max', [[Type.Integer, Type.Float], [Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const a = args[0] as PseudoNumber;
        const b = args[1] as PseudoNumber;
        return a.greaterEqual(b).value ? a : b;
    }
}

export class MinFunction extends BuiltInFunction {
    constructor() {
        super('min', [[Type.Integer, Type.Float], [Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const a = args[0] as PseudoNumber;
        const b = args[1] as PseudoNumber;
        return a.less(b).value ? a : b;
    }
}

export class SinFunction extends BuiltInFunction {
    constructor() {
        super('sin', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoNumber
        const value = Math.sin(Number(arg.value));
        return new PseudoFloat(value);
    }
}

export class CosFunction extends BuiltInFunction {
    constructor() {
        super('cos', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoNumber
        const value = Math.cos(Number(arg.value));
        return new PseudoFloat(value);
    }
}

export class TanFunction extends BuiltInFunction {
    constructor() {
        super('tan', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoNumber
        const value = Math.tan(Number(arg.value));
        return new PseudoFloat(value);
    }
}

export class ArcSinFunction extends BuiltInFunction {
    constructor() {
        super('arcsin', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoNumber
        const value = Math.asin(Number(arg.value));
        return new PseudoFloat(value);
    }
}

export class ArcCosFunction extends BuiltInFunction {
    constructor() {
        super('arccos', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoNumber
        const value = Math.acos(Number(arg.value));
        return new PseudoFloat(value);
    }
}

export class ArcTanFunction extends BuiltInFunction {
    constructor() {
        super('arctan', [[Type.Integer, Type.Float]]);
    }

    implementation(args: Value[]): Value {
        const arg = args[0] as PseudoNumber
        const value = Math.atan(Number(arg.value));
        return new PseudoFloat(value);
    }
}

export class RandomFunction extends BuiltInFunction {
    constructor() {
        super('random', []);
    }

    implementation(_: Value[]): Value {
        const random = Math.random();
        return new PseudoFloat(random);
    }
}

export class RandomIntFunction extends BuiltInFunction {
    constructor() {
        super('randomInt', [[Type.Integer], [Type.Integer]]);
    }

    implementation(args: Value[]): Value {
        const a = (args[0] as PseudoInteger).value;
        const b = (args[1] as PseudoInteger).value;

        const random = Math.random() * Number(b - a + 1n) + Number(a);
        return new PseudoInteger(BigInt(Math.floor(random)));
    }
}