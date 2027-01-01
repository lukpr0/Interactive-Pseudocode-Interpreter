import Slot from "../Slot";
import { PseudoFloat, PseudoFunction } from "../Types";
import { ArrayConstructor, ConcatFunction, DequeueFunction, JoinFunction, LengthFunction, PopFunction, PushFunction, ReverseFunction } from "./ArrayFunctions";
import { DeleteFunction, DictConstructor, DictKeys, DictValues } from "./DictFunctions";
import { ArcCosFunction, ArcSinFunction, ArcTanFunction, CeilFunction, CosFunction, FloorFunction, MaxFunction, MinFunction, PowFunction, RandomFunction, RandomIntFunction, SinFunction, SquarerootFunction, TanFunction } from "./MathFunctions";
import PrintFunction from "./PrintFunction";
import { TakeFunction } from "./SetFunctions";
import { CharFunction, CodepointFunction, ParseFunction, SplitFunction, SubstringFunction } from "./StringFunctions";

export const StandardFunctions = [
    new PrintFunction(),
    new ArrayConstructor(),
    new LengthFunction(),
    new PushFunction(),
    new PopFunction(),
    new DequeueFunction(),
    new ConcatFunction(),
    new JoinFunction(),
    new ReverseFunction(),

    new TakeFunction(),

    new FloorFunction(),
    new CeilFunction(),
    new SquarerootFunction(),
    new PowFunction(),
    new MaxFunction(),
    new MinFunction(),
    new SinFunction(),
    new CosFunction(),
    new TanFunction(),
    new ArcSinFunction(),
    new ArcCosFunction(),
    new ArcTanFunction(),
    new RandomFunction(),
    new RandomIntFunction(),

    new CodepointFunction(),
    new CharFunction(),
    new SubstringFunction(),
    new SplitFunction(),
    new ParseFunction(),

    new DictConstructor(),
    new DictKeys(),
    new DictValues(),
    new DeleteFunction(),
].map(f => { return { name: f.name, value: new Slot(new PseudoFunction(f)) }; });

export const StandardConstants = [
    { name: 'infinity', value: new PseudoFloat(Infinity) },
    { name: 'pi', value: new PseudoFloat(Math.PI) }
].map(f => { return { name: f.name, value: new Slot(f.value)}}).concat(StandardFunctions);