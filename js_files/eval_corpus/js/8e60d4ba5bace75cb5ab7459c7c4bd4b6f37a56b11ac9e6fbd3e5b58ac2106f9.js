
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor).Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new Uint8Array(v8);

function f10() {

    return v9;

}

const v12 = new v2(Float32Array);

function f13() {

    return v2;

}

Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f10 });

Object.defineProperty(v12, "constructor", { enumerable: true, value: f13 });

v12.slice();