import { describe } from "node:test";
import { everything, notArray, notDict, notInt, notNum, notReversable, notSet, notSized, notString, sized, testArgtype } from "./BaseTest";


describe('Test Built-in function typechecks', () => {
    testArgtype('Array', (a) => `Array(${a}, nil)`, ['1'], notInt);
    testArgtype('len', (a) => `len(${a})`, sized, notSized);
    testArgtype('push', (a) => `push(${a}, nil)`, ['[]'], notArray);
    testArgtype('pop', (a) => `pop(${a})`, ['[1]'], notArray);
    testArgtype('dequeue', (a) => `dequeue(${a})`, ['[1]'], notArray);
    testArgtype('concat', (a) => `concat(${a}, [])`, ['[]'], notArray);
    testArgtype('concat', (a) => `concat([], ${a})`, ['[]'], notArray);
    testArgtype('join', (a) => `join(${a}, ",")`, ['[]'], notArray);
    testArgtype('join', (a) => `join([], ${a})`, ['","'], notString);
    testArgtype('reverse', (a) => `reverse(${a})`, ['""', "[]"], notReversable);
    testArgtype('take', (a) => `take(${a})`, ["{}"], notSet);
    testArgtype('floor', (a) => `floor(${a})`, ['1', '1.5'], notNum);
    testArgtype('ceil', (a) => `ceil(${a})`, ['1', '1.5'], notNum);
    testArgtype('sqrt', (a) => `sqrt(${a})`, ['1', '1.5'], notNum);
    testArgtype('pow', (a) => `pow(2, ${a})`, ['1', '1.5'], notNum);
    testArgtype('pow', (a) => `pow(${a}, 2)`, ['1', '1.5'], notNum);
    testArgtype('max', (a) => `max(2, ${a})`, ['1', '1.5'], notNum);
    testArgtype('max', (a) => `max(${a}, 2)`, ['1', '1.5'], notNum);
    testArgtype('min', (a) => `min(2, ${a})`, ['1', '1.5'], notNum);
    testArgtype('min', (a) => `min(${a}, 2)`, ['1', '1.5'], notNum);
    testArgtype('sin', (a) => `sin(${a})`, ['1', '1.5'], notNum);
    testArgtype('cos', (a) => `cos(${a})`, ['1', '1.5'], notNum);
    testArgtype('tan', (a) => `tan(${a})`, ['1', '1.5'], notNum);
    testArgtype('arcsin', (a) => `sin(${a})`, ['1', '1.5'], notNum);
    testArgtype('arccos', (a) => `cos(${a})`, ['1', '1.5'], notNum);
    testArgtype('arctan', (a) => `tan(${a})`, ['1', '1.5'], notNum);
    testArgtype('randomInt', (a) => `randomInt(${a}, 100)`, ["0"], notInt);
    testArgtype('randomInt', (a) => `randomInt(-100, ${a})`, ["0"], notInt);
    testArgtype('codepoint', (a) => `codepoint(${a})`, ['"a"'], notString);
    testArgtype('char', (a) => `char(${a})`, ['97'], notInt);
    testArgtype('substring', (a) => `substring(${a}, 0, 1)`, ['"abc"'], notString);
    testArgtype('substring', (a) => `substring("abc", ${a}, 1)`, ["0"], notInt);
    testArgtype('substring', (a) => `substring("abc", 0, ${a})`, ["1"], notInt);
    testArgtype('split', (a) => `split(${a}, "")`, ['"abc"'], notString);
    testArgtype('split', (a) => `split("abc", ${a})`, ['""'], notString);
    testArgtype('parse', (a) => `parse(${a})`, ['"1"'], notString);
    testArgtype('print', (a) => `print(${a})`, everything, []);
    testArgtype('keys', (a) => `keys(${a})`, ['Dict()'], notDict);
    testArgtype('values', (a) => `values(${a})`, ['Dict()'], notDict);
    testArgtype('delete', (a) => `delete(${a}, 1)`, ['[1:1]'], notDict);
    testArgtype('delete', (a) => `delete([1:1], ${a})`, everything, []);
})