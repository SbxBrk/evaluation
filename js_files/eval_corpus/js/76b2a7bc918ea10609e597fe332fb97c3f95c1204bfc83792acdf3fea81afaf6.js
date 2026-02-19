
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Float16Array;

const v8 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v9 = new v3(v8);

function f10() {

    return v3;

}

Object.defineProperty(f10, Symbol.species, { writable: true, configurable: true, value: Float64Array });

v9.constructor = f10;

v9.slice();