
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1247228538 };

const v4 = new ArrayBuffer(237, v2);

const v6 = new Uint32Array(v4);

const t3 = constructor(v2, 1247228538).Float16Array;

new t3(v6);