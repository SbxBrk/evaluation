
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(1583, { maxByteLength: 1073741824 });

const v6 = new Float32Array(v4);

v6[1] = v6;

const v9 = constructor(v4, constructor, SharedArrayBuffer).Float16Array;

const v14 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v15 = new v9(v14);

v15.set(v6);