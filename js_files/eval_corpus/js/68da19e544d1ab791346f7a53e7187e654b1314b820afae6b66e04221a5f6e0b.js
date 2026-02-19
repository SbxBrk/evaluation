
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(constructor, constructor, constructor, Uint16Array).Float16Array;

const v5 = new t0(1024);

function f6() {

    return v5;

}

const v8 = new Uint16Array(Float32Array);

function f9() {

    return f9;

}

Object.defineProperty(f9, Symbol.species, { enumerable: true, value: f6 });

Object.defineProperty(v8, "constructor", { value: f9 });

v8.slice();