import fs from 'node:fs';
import path from 'node:path'
import ignore from 'ignore'
import { group } from 'node:console';

const BASEPATH = '../../Algorithms';

const ignoreContent = fs.readFileSync(path.join(BASEPATH, '.buildignore'), 'utf-8').toString().split(/\r?\n/);
const ig = ignore()
    .add(ignoreContent)
    .add('.buildignore');

const files = traverse(BASEPATH)
    .map((file) => path.relative(BASEPATH, file));

const allowedFiles = ig.filter(files)
    .map(split)
    .map(readFile);


const algorithms = JSON.stringify(toObj(allowedFiles))

fs.writeFileSync('./src/lib/assets/algorithms.json', algorithms)

function toObj(files) {
    let map = new Map();
    for (const [dir, name, content] of files) {
        if (!map.has(dir)) map.set(dir, []);
        map.get(dir).push({name, code: content});
    }

    let obj = { groups: []}
    for (const [dir, algos] of map) {
        obj.groups.push({ name: dir, algos })
    }

    return obj;
}

function split(filepath) {
    const dir = path.dirname(filepath);
    const ext = path.extname(filepath);
    const name = filepath.replace(ext, '').replace(dir, '');
    return [dir, name.slice(1)];
}

function traverse(directory) {
    const paths = fs.readdirSync(directory);
    const files = [];
    for (const p of paths) {
        const filepath = path.join(directory, p);
        const file = fs.lstatSync(filepath);
        if (file.isDirectory()) {
            const sub = traverse(filepath);
            files.push(...sub);
        } else {
            files.push(filepath);
        }
    }
    return files;
}

function readFile([dir, name]) {
    const filepath = path.join(BASEPATH, dir, name + '.pseudo');
    const content = fs.readFileSync(filepath, 'utf-8').toString();
    return [dir, name, content]
}