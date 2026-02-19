
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = constructor().Float16Array;

const v4 = new t0(ArrayBuffer);

function f5() {

    return f5;

}

function f6(a7, a8) {

    const v14 = new SharedArrayBuffer(21, { maxByteLength: 21 });

    const v15 = new Uint32Array(v14);

    return v15;

}

Object.defineProperty(f5, Symbol.species, { configurable: true, value: f6 });

v4.constructor = f5;

v4.slice();