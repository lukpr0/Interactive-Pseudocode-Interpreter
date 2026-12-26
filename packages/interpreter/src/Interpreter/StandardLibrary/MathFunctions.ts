import { BuiltInTypeError } from "../Errors/index.js"
import Type from "../Type.js"
import { PseudoFloat, PseudoInteger} from "../Types/index.js"
import type { Value } from "../Value.js"
import BuiltInFunction from "./BuiltInFunction.js"

export class FloorFunction extends BuiltInFunction {
    constructor() {
        super(1, 'floor')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.floor(Number(args[0].value));
        return new PseudoInteger(BigInt(value));
    }
}

export class CeilFunction extends BuiltInFunction {
    constructor() {
        super(1, 'ceil')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.ceil(Number(args[0].value));
        return new PseudoInteger(BigInt(value));
    }
}

export class SquarerootFunction extends BuiltInFunction {
    constructor() {
        super(1, 'sqrt')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.sqrt(Number(args[0].value));
        return new PseudoFloat(value);
    }
}

export class PowFunction extends BuiltInFunction {
    constructor() {
        super(2, 'pow')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        if (args[1]?.type != Type.Integer && args[1]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[1]!.type)
        }
        if (args[0].type == Type.Integer && args[1].type == Type.Integer) {
            return new PseudoInteger(BigInt(args[0].value ** args[1].value))
        }
        return new PseudoFloat(Number(args[0].value) ** Number(args[1].value))
    }
}

export class MaxFunction extends BuiltInFunction {
    constructor() {
        super(2, 'max')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        if (args[1]?.type != Type.Integer && args[1]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[1]!.type)
        }
        const a = args[0]
        const b = args[1]
        if (a.greaterEqual(b).value) {
            return a
        } else {
            return b
        }
    }
}

export class MinFunction extends BuiltInFunction {
    constructor() {
        super(2, 'min')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        if (args[1]?.type != Type.Integer && args[1]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[1]!.type)
        }
        const a = args[0]
        const b = args[1]
        if (a.less(b).value) {
            return a
        } else {
            return b
        }
    }
}

export class SinFunction extends BuiltInFunction {
    constructor() {
        super(1, 'sin')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.sin(Number(args[0].value));
        return new PseudoFloat(value);
    }
}

export class CosFunction extends BuiltInFunction {
    constructor() {
        super(1, 'cos')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.cos(Number(args[0].value));
        return new PseudoFloat(value);
    }
}

export class TanFunction extends BuiltInFunction {
    constructor() {
        super(1, 'tan')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.tan(Number(args[0].value));
        return new PseudoFloat(value);
    }
}

export class ArcSinFunction extends BuiltInFunction {
    constructor() {
        super(1, 'arcsin')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.asin(Number(args[0].value));
        return new PseudoFloat(value);
    }
}

export class ArcCosFunction extends BuiltInFunction {
    constructor() {
        super(1, 'arccos')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.acos(Number(args[0].value));
        return new PseudoFloat(value);
    }
}

export class ArcTanFunction extends BuiltInFunction {
    constructor() {
        super(1, 'arctan')
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer && args[0]?.type != Type.Float) {
            throw new BuiltInTypeError([Type.Integer, Type.Float], args[0]!.type)
        }
        const value = Math.atan(Number(args[0].value));
        return new PseudoFloat(value);
    }
}

export class RandomFunction extends BuiltInFunction {
    constructor() {
        super(0, 'random');
    }

    eval(args: Value[]): Value {
        const random = Math.random();
        return new PseudoFloat(random);
    }
}

export class RandomIntFunction extends BuiltInFunction {
    constructor() {
        super(2, 'randomInt');
    }

    eval(args: Value[]): Value {
        if (args[0]?.type != Type.Integer) {
            throw new BuiltInTypeError([Type.Integer], args[0]!.type)
        }
        if (args[1]?.type != Type.Integer) {
            throw new BuiltInTypeError([Type.Integer], args[1]!.type)
        }
        let a = args[0].value;
        let b = args[1].value;

        const random = Math.random() * Number(b - a + 1n) + Number(a);
        return new PseudoInteger(BigInt(Math.floor(random)));
    }
}