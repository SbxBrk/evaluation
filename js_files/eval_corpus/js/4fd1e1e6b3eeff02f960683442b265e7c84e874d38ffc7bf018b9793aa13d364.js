
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[2] = [];

const v5 = constructor(constructor, constructor).Float16Array;

const v8 = { maxByteLength: 268435441 };

const v10 = new ArrayBuffer(1024, v8);

const v11 = new v5(v10);

function f12() {

    return v11;

}

const v13 = new Float64Array(Float32Array);

function f15() {

    return v8;

}

Object.defineProperty(f15, Symbol.species, { enumerable: true, value: f12 });

Object.defineProperty(v13, "constructor", { enumerable: true, value: f15 });

v13.slice();