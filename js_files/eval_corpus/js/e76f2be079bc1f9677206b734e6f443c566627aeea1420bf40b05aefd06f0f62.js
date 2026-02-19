
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(Uint32Array, 2120, constructor, Uint32Array, 2120).Float16Array;

const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v10 = new v4(2120);

function f11() {

    return v10;

}

const v12 = new Uint32Array(v9);

function f13() {

    return 2120;

}

Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f11 });

Object.defineProperty(v12, "constructor", { enumerable: true, value: f13 });

v12.slice();