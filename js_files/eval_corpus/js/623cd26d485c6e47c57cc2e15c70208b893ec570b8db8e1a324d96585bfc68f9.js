
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v4 = new t0(ArrayBuffer);

function f5() {

    return ArrayBuffer;

}

function f6(a7, a8) {

    const v13 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });

    const v15 = new Uint16Array(v13);

    return v15;

}

Object.defineProperty(f5, Symbol.species, { configurable: true, value: f6 });

v4.constructor = f5;

v4.slice();