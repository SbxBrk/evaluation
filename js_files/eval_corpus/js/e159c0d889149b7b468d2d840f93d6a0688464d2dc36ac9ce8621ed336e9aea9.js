
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Float32Array, 1, { value: 1531 });

const v5 = constructor(Uint32Array).Float16Array;

const v10 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v11 = new Uint32Array(v10);

function f12() {

    return v11;

}

const v13 = new v5(Float32Array);

function f14() {

    return Float32Array;

}

Object.defineProperty(f14, Symbol.species, { enumerable: true, value: f12 });

Object.defineProperty(v13, "constructor", { enumerable: true, value: f14 });

v13.slice().set(v13);