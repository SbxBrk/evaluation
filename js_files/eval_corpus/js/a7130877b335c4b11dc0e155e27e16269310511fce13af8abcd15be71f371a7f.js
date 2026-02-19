
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {

    return a1;

}

const v3 = f0.toString();

const v7 = constructor(constructor).Float16Array;

const v12 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v13 = new v7(v12);

v13.set(v3);

v13.constructor = Uint8ClampedArray;

v13.slice();