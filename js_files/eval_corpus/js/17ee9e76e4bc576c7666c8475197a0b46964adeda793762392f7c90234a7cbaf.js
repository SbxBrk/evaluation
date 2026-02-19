
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 65536 };

const t0 = constructor(27, constructor).Float16Array;

const v6 = new t0(27);

const v9 = new SharedArrayBuffer(1024, v2);

const v11 = new Uint16Array(v9);

v11.set(v6);