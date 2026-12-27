import { BuiltInTypeError } from "../Errors/BuiltInTypeError.js";
import { InternalError } from "../Errors/InternalError.js";
import type Type from "../Type.js";
import type { Value } from "../Value.js";

export default abstract class BuiltInFunction {
    name: string
    argTypes: Type[][]
    constructor(name: string, argTypes: Type[][] | undefined) {
        this.name = name;
        this.argTypes = argTypes ?? []
    }

    public eval(args: Value[]): Value {
        this.checkTypes(args);
        return this.implementation(args);
    }

    abstract implementation(args: Value[]): Value;

    private checkTypes(args: Value[]) {
        if (args.length != this.argTypes.length) throw new InternalError("Incompatible number of arguments");
        for (let i = 0; i < args.length; i++) {
            if (!this.argTypes[i]!.includes(args[i]?.type!)) {
                throw new BuiltInTypeError(this.argTypes[i]!, args[i]?.type!);
            }
        }
    }

    public getArgCount(): number {
        return this.argTypes.length;
    }

}