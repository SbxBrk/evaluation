
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor(constructor).Float16Array;

const v4 = new t0(ArrayBuffer);

function f5() {

    return ArrayBuffer;

}

function f6() {

    const v9 = new Uint32Array(3127);

    return v9;

}

Object.defineProperty(f5, Symbol.species, { writable: true, configurable: true, value: f6 });

v4.constructor = f5;

v4.slice();