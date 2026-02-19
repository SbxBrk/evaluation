
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v8 = new v2(v7);

function f9() {

    return v8;

}

const v12 = new Uint8Array(Float32Array);

function f13() {

    return v7;

}

Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f9 });

Object.defineProperty(v12, "constructor", { enumerable: true, value: f13 });

v12.slice();