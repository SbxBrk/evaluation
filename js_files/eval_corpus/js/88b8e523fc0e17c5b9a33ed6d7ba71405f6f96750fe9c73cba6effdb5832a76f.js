
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new SharedArrayBuffer(153, { maxByteLength: 153 });

const v6 = new Uint8Array(v5);

const t2 = constructor(constructor, v5).Float16Array;

const v11 = new t2(Int16Array);

v6.set(v11);