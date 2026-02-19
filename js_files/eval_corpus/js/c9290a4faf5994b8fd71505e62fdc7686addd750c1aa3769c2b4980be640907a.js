
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor().Float16Array;

const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v8 = new v2(v7);

v8[316] = v8;

function f9() {

    return f9;

}

function f10(a11, a12) {

    const v17 = new SharedArrayBuffer(2018, { maxByteLength: 2018 });

    const v19 = new Uint16Array(v17);

    return v19;

}

Object.defineProperty(f9, Symbol.species, { configurable: true, value: f10 });

v8.constructor = f9;

v8.slice();