
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v6 = { maxByteLength: 268435441 };

const v8 = new ArrayBuffer(1024, v6);

const v9 = new v3(v8);

function f10() {

    return v9;

}

const v12 = new Int32Array(Float32Array);

function f13() {

    return v6;

}

Object.defineProperty(f13, Symbol.species, { enumerable: true, value: f10 });

Object.defineProperty(v12, "constructor", { enumerable: true, value: f13 });

v12.slice();