
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = constructor(Symbol).Float16Array;

const v9 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v10 = new Int8Array(v9);

function f11() {

    return v10;

}

const v12 = new v4(v9);

function f13() {

    return 1024;

}

Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f11 });

Object.defineProperty(v12, "constructor", { enumerable: true, value: f13 });

v12.slice();