
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Float16Array;

const v6 = new ArrayBuffer(237, { maxByteLength: 1247228538 });

const v8 = new Uint32Array(v6);

const v9 = new v1(v6);

v9.set(v8);