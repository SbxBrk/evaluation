
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new Int8Array(v8);

function f10() {

    return v9;

}

const v12 = new v3(Float32Array);

function f13() {

    return Int8Array;

}

Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f10 });

Object.defineProperty(v12, "constructor", { enumerable: true, value: f13 });

v12.slice(Float32Array, f13, v9, 268435441).set(v12);