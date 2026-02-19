
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(127, { maxByteLength: 512 });

const v7 = constructor();

const t2 = v7.Float16Array;

const v9 = new t2(v4);

function f10() {

    return v7;

}

Object.defineProperty(f10, Symbol.species, { writable: true, configurable: true, value: Float64Array });

v9.constructor = f10;

v9.slice();