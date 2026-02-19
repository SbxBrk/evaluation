
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });

const v6 = new Uint8ClampedArray(v5);

const t2 = constructor(1024).Float16Array;

new t2(v6);