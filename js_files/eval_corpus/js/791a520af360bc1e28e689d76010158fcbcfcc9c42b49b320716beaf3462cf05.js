
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });

const v7 = new Float32Array(v4);

function f8() {

    return 1;

}

v7[Symbol.toPrimitive] = f8;

v7[1] = v7;

const v13 = constructor(Symbol, constructor, constructor, SharedArrayBuffer, constructor).Float16Array;

const v18 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v19 = new v13(v18);

v19.set(v7);