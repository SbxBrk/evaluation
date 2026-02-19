
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(4);

const v5 = constructor(4, v2, constructor, constructor, v2).Float16Array;

const v10 = new ArrayBuffer(1024, { maxByteLength: 268435441 });

const v11 = new v5(v10);

v11.set(v2);