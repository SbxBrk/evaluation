
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v4 = new t0(1951);

function f6() {

    return v4;

}

const v9 = new Uint8Array(Float32Array);

function f10() {

    return constructor;

}

Object.defineProperty(f10, Symbol.species, { enumerable: true, value: f6 });

Object.defineProperty(v9, "constructor", { enumerable: true, value: f10 });

v9.slice();