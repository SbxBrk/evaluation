
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(6);

const v4 = { maxByteLength: 268435441 };

const v7 = constructor(constructor, v4, Int32Array, 268435441).Float16Array;

const v10 = new ArrayBuffer(1024, v4);

const v11 = new v7(v10);

v11.set(v2);