
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor(constructor).Float16Array;

const v7 = new SharedArrayBuffer(9, { maxByteLength: 1024 });

const v8 = new v2(v7);

function f9(a10) {

    return a10;

}

function f11(a12) {

    const v15 = new Uint8Array(255);

    return v15;

}

f9[Symbol.species] = f11;

v8.constructor = f9;

v8.slice();