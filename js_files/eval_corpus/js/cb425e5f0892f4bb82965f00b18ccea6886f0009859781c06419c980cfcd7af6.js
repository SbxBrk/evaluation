
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = constructor();

const v2 = v1.Float16Array;

const v7 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v8 = new v2(v7);

function f9() {

    return 268435441;

}

function f10() {

    new Int8Array(v8);

    const v14 = new Int8Array(3036);

    return v14;

}

Object.defineProperty(f9, Symbol.species, { writable: true, configurable: true, value: f10 });

v8.constructor = f9;

v8.slice(v8, v1, f10, 268435441, ArrayBuffer);