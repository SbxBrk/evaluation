
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v5 = new t0(1024);

function f6() {

    return f6;

}

Object.defineProperty(f6, Symbol.species, { writable: true, configurable: true, value: Float64Array });

v5.constructor = f6;

v5.slice();