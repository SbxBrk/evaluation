
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor, constructor, constructor).Float16Array;

const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v8 = new v2(v7);

function f9() {

    return v8;

}

const v11 = new v2(Float32Array);

function f12() {

    return f12;

}

Object.defineProperty(f12, Symbol.species, { enumerable: true, value: f9 });

Object.defineProperty(v11, "constructor", { enumerable: true, value: f12 });

v11.slice(f9);