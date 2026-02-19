
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2.5585947711691453e+307,-280.83789669800717,648.1215794040243,-2.220446049250313e-16,-1000000000.0];

function f1(a2, a3) {

    return v0;

}

function f4(a5, a6) {

    return v0;

}

Object.defineProperty(f4, "toString", { writable: true, configurable: true, enumerable: true, value: f1 });

const v7 = f4.toString(f4, f1, v0);

const v11 = constructor(constructor).Float16Array;

const v16 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v17 = new v11(v16);

v17.set(v7);

v17.constructor = Uint8ClampedArray;

v17.slice();